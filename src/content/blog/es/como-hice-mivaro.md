---
title: 'Tu banco ya te avisa: cómo hice MiVaro'
description: 'Una app de finanzas que lee la notificación del banco en tu teléfono, sin contraseñas ni servidor. Y qué pasó cuando Android dejó de pasarle los avisos.'
date: 2026-12-26
tags: [MiVaro, Android, Kotlin, Flutter, Privacidad]
translationKey: how-i-built-mivaro
accent: green
---

Anotar cada gasto a mano cansa. Las apps que lo hacen solas suelen pedir algo a cambio: la contraseña de tu banco o una copia de tus movimientos en su servidor.

Pero el teléfono ya sabe cuánto gastaste. Pagas, y unos segundos después llega la notificación del banco con el monto y el comercio. [MiVaro](/proyectos/mivaro/) parte de ahí: **tu banco te avisa y MiVaro lo anota, si tú dices que sí**.

La idea viene de un proyecto anterior para mi familia y de unas cuentas que ya se llevaban en una hoja de cálculo. Esta vez quise que cualquiera pudiera instalarla.

## Qué pasa cuando pagas

1. El banco manda su notificación.
2. MiVaro revisa de qué app viene. Si no es una de las que elegiste, la descarta sin leer el texto.
3. Si es una de ellas, saca el monto y el comercio, y propone una categoría.
4. Tú registras, editas o ignoras.
5. El movimiento se guarda en el teléfono. Si conectaste una hoja de Google, también se copia ahí.

El paso 4 es el importante. Un aviso con un monto no siempre es un gasto: puede ser un retiro, un pase entre tus propias cuentas o el mismo cobro repetido. La app advierte cuando algo no cuadra, pero no decide por ti.

## Privacidad: lo más fácil de cuidar es lo que no tienes

MiVaro no tiene servidor propio, cuentas de usuario, anuncios ni analítica. No hay una base de datos con los gastos de todos porque nunca salen hacia mí.

Eso no significa que la app nunca use internet. Si buscas o sigues una criptomoneda, CoinGecko recibe esa consulta, pero no cuánto tienes. Si conectas una hoja, tus movimientos van a tu propia cuenta de Google. Y una vez al día la app le pregunta a GitHub si hay una versión nueva. Todo está escrito en su [página de privacidad](https://github.com/tinnlaroli/mivaro/blob/main/PRIVACY.md), porque "tus datos son privados" no dice nada si no explicas las excepciones.

## Por qué Kotlin y Flutter a la vez

Las pantallas están en Flutter. La detección, los datos y la sincronización están en Kotlin.

La razón es práctica: **los avisos del banco llegan con la app cerrada**, y en ese momento Flutter no está corriendo. Lo que tiene que funcionar siempre vive del lado nativo. Flutter pide datos, los pinta y manda acciones; no guarda dinero ni decide reglas.

Esa separación trajo otra ventaja: las reglas no dependen de Android y se prueban en la computadora, sin un teléfono conectado.

## Dos detalles aburridos que importan

**El dinero se guarda en centavos enteros.** Con decimales, los errores de redondeo se acumulan. Además, cada monto lleva su moneda, y sumar pesos con dólares falla de inmediato en lugar de dar un total que parece correcto.

**Reintentar no duplica.** Todo se guarda primero en el teléfono, y los cambios pendientes esperan a que haya conexión. Cada movimiento tiene un id único, así que si el envío a la hoja se corta y se repite, llega una sola vez.

## Detectó la primera compra. Las siguientes, no

En la computadora, las pruebas pasaban. En un teléfono real, MiVaro detectó el primer aviso y después se quedó callada.

Lo confuso era que **el permiso seguía dado**. En los ajustes todo se veía bien. Al revisar el teléfono, resultó que Android había desconectado el servicio que lee las notificaciones. Tener permiso y estar conectado son dos cosas distintas, y yo solo estaba mirando la primera.

Lo peor no fue perder un aviso. Fue que la app **no decía nada**. Una app de gastos que deja de anotar en silencio es peor que una libreta, porque confías en ella.

La versión 0.3.7 cambia eso:

- **Comprueba la conexión, no solo el permiso.** Si Android la cortó, la pantalla de inicio te lo dice.
- **Intenta reconectarse** cuando el sistema la desconecta, y te deja hacerlo con un toque.
- **Repasa la barra de notificaciones** al volver a conectarse y al abrir la app, por si algún aviso sigue ahí sin leerse. Lo ya visto no se repite.
- **Separa los avisos agrupados.** Si el banco junta varias compras en una notificación, cada una se lee por su cuenta.
- **Muestra el último aviso recibido** en los ajustes, para que puedas comprobar que la lectura funciona.

¿Está resuelto? Todavía no puedo decir eso. La corrección pasa sus pruebas, pero falta verla en un corte real y con más compras de verdad.

## Lo que las pruebas no me dijeron

MiVaro tiene 147 pruebas automáticas entre Flutter y Kotlin, y corren en GitHub antes de publicar cada versión. Sirven muchísimo: puedo cambiar una pantalla sin miedo a romper los saldos.

Pero ninguna podía avisarme de esto. Los textos de prueba imitan correos de los bancos, no sus notificaciones reales, y corren en una computadora, donde Android no está para desconectar nada. Probar en un teléfono, con compras reales, no es el último paso. Es donde aparece el problema principal.

## Lo que sigue

Lo más importante es juntar ejemplos de cómo avisa cada banco. Si uno no pone el monto en la notificación, no hay nada que detectar, y es mejor saberlo pronto. Después vienen el bloqueo con huella, un respaldo cifrado y las metas de ahorro.

MiVaro es gratuita y de código abierto, con licencia GPL-3.0. Puedes [descargarla](https://github.com/tinnlaroli/mivaro/releases/latest) en un teléfono con Android 8 o superior, pero por ahora no la uses como tu único registro.

Y si quieres ayudar, no necesitas programar: [cuéntame cómo te avisa tu banco](https://github.com/tinnlaroli/mivaro/issues/new?template=agregar-banco.yml), siempre con datos inventados.
