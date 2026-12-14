---
title: 'De 40 horas a 5 minutos: automatizar el alta de tiendas en un ERP multi-inquilino'
description: 'Mi estadía en MDSystems: convertir un alta manual en un flujo automático con PHP, MySQL y Mercado Pago. Sesiones que se mezclaban, un hosting que dijo que no y una base por cliente.'
date: 2026-12-14
tags: [MDSystems, PHP, Multi-tenant, Estadías]
translationKey: multi-tenant-onboarding
accent: cyan
---

En mi estadía de TSU llegué a MDSystems, una empresa de Veracruz que vende un ERP de punto de venta hecho en PHP. El sistema funcionaba bien para quien ya lo tenía. El problema era meter a alguien nuevo.

Dar de alta una tienda significaba crear su base de datos a mano, configurar archivos internos y, en la versión más completa, habilitar un subdominio. Todo eso tomaba **entre 30 y 40 horas por cliente**, casi una semana de un desarrollador. Y solo un par de personas en la empresa sabían hacerlo de principio a fin.

Mi proyecto, que después se convirtió en mi tesina, fue automatizar ese proceso. Este artículo es la versión corta y honesta de cómo salió.

## Una base de datos por cliente

Hay tres formas comunes de hacer un sistema multi-inquilino: una base de datos por cliente, un esquema por cliente dentro de la misma base, o una sola base con una columna que dice de quién es cada fila.

Elegimos la primera. Cada tienda tiene su propia base MySQL y una base principal solo guarda quién es cada cliente, qué plan tiene y a qué base conectarse. Con eso:

- Una consulta mal hecha en una tienda no puede tocar los datos de otra.
- Respaldar o dar de baja a un cliente es mover una sola base.
- Se puede personalizar una tienda sin afectar a las demás.

El costo es que crear todo eso a mano es justo lo que tardaba 40 horas. Así que la automatización no era un extra: era lo que hacía viable el modelo.

## El primer bug: sesiones que se mezclaban

Antes de automatizar nada, tuve que arreglar el inicio de sesión. El sistema decidía a qué base conectarse guardando datos en cookies, y eso fallaba de formas raras: con dos o más tiendas, las consultas empezaban a mezclar tablas de la base principal con las del cliente.

Encontré tres causas, una detrás de otra:

1. **El prefijo se pegaba dos veces.** El nombre de la base se armaba concatenando un prefijo al guardar la cookie y otra vez al conectar. Resultado: un nombre que no existía.
2. **La validación de sesión era demasiado blanda.** Revisaba si la variable "no estaba vacía" en lugar de si realmente existía con un valor válido. Cambiarla a `isset()` con una verificación completa evitó que una sesión heredara datos de otra.
3. **Cerrar sesión no cerraba nada.** Las cookies del cliente seguían vivas después del logout, así que el siguiente usuario en el mismo navegador entraba con el contexto del anterior. El cierre de sesión ahora destruye la sesión, borra cada cookie y redirige.

Lo que más me sirvió no fue ninguna herramienta sofisticada, sino `tail -f` sobre el log de errores de PHP mientras probaba con mis compañeros, cada quien con su tienda. Ver los mensajes en vivo me permitió encontrar en qué paso exacto se cruzaban los datos.

## Sacar la lógica de donde no iba

La primera versión del cambio de base vivía en `config.php`, un archivo que debía tener solo constantes. Funcionaba, pero cualquier cambio rompía algo. Moví esa lógica a un módulo propio que decide la conexión según el estado del usuario:

- **Sin sesión:** base principal.
- **Con sesión pero sin aceptar términos:** base principal, con el modal de términos.
- **Con sesión y términos aceptados:** la base de su tienda.

Al hacerlo apareció otro problema: el login esperaba una respuesta JSON, pero el módulo de inicio hacía una redirección antes de que llegara. Tuve que separar las respuestas para peticiones AJAX de las redirecciones normales.

## El script que crea una tienda

Con el login estable, escribí el script de alta. En resumen hace esto:

1. Valida la configuración y que la empresa exista y esté activa o en prueba.
2. Crea la base de datos con un nombre único a partir del identificador del cliente.
3. Importa un esqueleto con la estructura completa del ERP.
4. Crea un usuario de MySQL con permisos solo sobre esa base.
5. Guarda las credenciales en la base principal y prueba la conexión.
6. Inserta la compañía, el administrador, la primera tienda y su caja.

La parte que más tiempo llevó fue decidir qué datos copiar. Revisé las tablas una por una y separé dos grupos. Las que todas las tiendas necesitan con datos desde el día uno (catálogos del SAT para facturar, impuestos como IVA 16 % y fronterizo 8 %, unidades, moneda, idiomas y plantillas del punto de venta) y las que deben empezar vacías (ventas, productos, clientes, inventario). Así cada tienda nueva puede vender de inmediato sin heredar nada de otro cliente.

## El hosting dijo que no

Cuando llegó el momento de probarlo en producción, descubrí algo que no estaba en ningún diagrama: el hosting compartido **no permite crear bases de datos ni usuarios desde PHP**. Esos comandos necesitan privilegios que el proveedor bloquea.

No había forma de saltarlo desde el código. Lo que hice fue dejar el script modular y documentado, para que funcione completo en un servidor propio (VPS), y señalar esa migración como el siguiente paso del proyecto. Fue mi primera lección de que la infraestructura también es parte del diseño, no algo que se decide al final.

## Probar primero, pagar después

El flujo final quedó así:

1. El cliente elige un plan en la landing: básico o premium, mensual o anual.
2. Llena un formulario que valida en vivo (con AJAX) que el correo y el alias de la tienda no estén repetidos.
3. Al entrar al ERP acepta los términos y, si su base todavía no existe, el sistema la crea en ese momento.
4. Tiene 15 días de prueba con todo lo de su plan, con un aviso visible del tiempo restante.
5. Cuando decide pagar, lo hace con Checkout Pro de Mercado Pago. Cada resultado (fallido, pendiente o aprobado) tiene su propia pantalla, para que nadie pierda su registro por un pago rechazado.
6. Mercado Pago avisa al sistema por un webhook, que registra el pago en la base principal y activa o renueva la suscripción.

Dos detalles de los que estoy orgulloso:

- **La prueba se lee de la base, no de la sesión.** Las variables de sesión se perdían al cambiar de la base principal a la del cliente. Consultar la fecha de vencimiento cada vez hace que el aviso y el bloqueo sean siempre correctos.
- **El plan se valida dos veces.** El plan básico no puede crear más sucursales. Ocultar el botón en el menú es solo la mitad: alguien podría llamar la ruta directamente, así que el servidor vuelve a revisar el plan antes de crear nada.

El pago vive en la landing y no en el ERP por una razón práctica: la librería de Mercado Pago pedía una versión de PHP más nueva que la del sistema, y actualizarla ponía en riesgo procesos que ya funcionaban.

## Lo que me llevé

- **Entender antes de reescribir.** Era código heredado y sin llaves foráneas. Si hubiera empezado reescribiendo, habría roto cosas que no sabía que existían.
- **El análisis de la base debió ir primero.** Hice los diagramas de la base principal y de la base por cliente a mitad del proyecto. Me ayudaron muchísimo, pero me habrían ahorrado semanas al principio.
- **Scrum sí sirve cuando el alcance cambia.** La arquitectura cambió dos veces después de reuniones con el Product Owner. Con sprints de dos semanas eso fue un ajuste, no un desastre.

## Después de la tesina

La tesina termina en el punto en que el pago todavía necesitaba una revisión manual para activar la cuenta. Ese no fue el final del proyecto. Después de la estadía seguí trabajando con MDSystems como subcontratado y una de las cosas que hice fue justo esa: integrar el **webhook de Mercado Pago**.

Cuando un cliente paga, Mercado Pago le avisa al sistema con una petición a una ruta propia. El sistema guarda la referencia, el método y la fecha en la base principal, y activa o renueva la suscripción. Ya nadie tiene que revisar pagos a mano para encender una tienda.

Lo que la tesina dejó como ideas para el futuro, como avisar por correo o WhatsApp cuando una prueba está por terminar, sigue siendo una buena lista de siguientes pasos.

Puedes ver capturas del flujo y las decisiones técnicas en la [página del proyecto](/proyectos/mdsystems/).
