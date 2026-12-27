---
title: 'Cuándo mostrar un ✓: cómo hice Cotar'
description: 'Una app para ordenar las fotos de una obra. Lo difícil no fue subirlas, sino saber cuándo decir que ya están guardadas.'
date: 2026-12-26
tags: [Cotar, React, PostgreSQL, Seguridad, PWA]
translationKey: how-i-built-cotar
accent: orange
---

Las fotos de una remodelación acaban en todos lados: unas en el carrete, otras en un chat, varias repetidas y casi ninguna con contexto. Meses después quieres saber qué había detrás de esa pared, y toca buscar entre cientos.

[Cotar](/proyectos/cotar/) las ordena por obra y por etapa, y distingue tres momentos: **antes, durante y después**. Con dos fotos del mismo lugar arma un comparador que se mueve con el dedo.

Esa es la parte que se ve. La que más me hizo pensar fue un símbolo de un solo carácter.

## Un ✓ es una promesa

Una razón para usar Cotar es liberar espacio en el teléfono. Entonces, cuando la app dice "guardada", alguien puede borrar su copia. Si el ✓ se equivoca, esa foto ya no existe.

Por eso no aparece cuando termina la barra de avance. Que el teléfono haya enviado todo no prueba que haya llegado bien. El camino completo es este:

1. El teléfono calcula la huella del archivo y pide permiso para subirlo.
2. La API revisa que no esté repetido y firma una autorización solo para esa foto.
3. El teléfono la sube directo a la nube, sin pasar por mi servidor.
4. La API le pregunta a la nube si el archivo existe y si su formato y su tamaño son los que se declararon.
5. Solo entonces se guarda en la base y aparece el ✓.

Mientras tanto, la app dice "Comprobando que llegó bien". Es un segundo más de espera, y vale la pena.

### El caso que no esperaba

Al probar con la cuenta real de Cloudinary encontré algo raro: con su respaldo activado, **una foto borrada seguía respondiendo que existía**. Contestaba con un 200, pero era un marcador vacío, de cero bytes.

Con una comprobación ingenua, Cotar habría marcado como guardada una foto que ya no estaba. Ahora trata ese marcador como lo que es: nada.

## La señal se va a media obra

Si se corta la conexión, puede pasar que la foto haya llegado y solo se perdiera la respuesta. Reintentar a ciegas la duplicaría.

Cada foto conserva su intento. Al reintentar, lo primero es preguntar si ya estaba. Y confirmar dos veces devuelve la misma foto, no una copia.

## Las fotos de una casa dicen dónde está

Muchos teléfonos guardan las coordenadas dentro de la foto. En una app que comparte enlaces, eso es la dirección de alguien.

- **Lo que se ve en pantalla sale sin metadatos.** El original, que puede traerlos, solo lo descarga su dueño.
- **Cambiar la dirección de la imagen no sirve.** La firma cubre el tamaño pedido, así que quitarlo para llegar al original responde con un error.
- **El enlace público pasa por la API.** Al apagarlo, la página deja de responder de inmediato; una imagen ya abierta puede quedar hasta cinco minutos en ese navegador.

Quien abre el enlace no ve notas, compras, ubicación ni fotos privadas. Y no es que la pantalla las esconda: esa parte entra a PostgreSQL con un rol que **no puede leer ninguna tabla**, solo ejecutar funciones hechas para compartir.

Con las cuentas pasa algo parecido. Cada consulta lleva la identidad de quien la hace y la base filtra las filas. Si mañana me equivoco en la API, la base sigue diciendo que no. Hay pruebas que intentan leer la obra de otra persona, y corren en cada cambio.

## Un respaldo que no has restaurado es una suposición

Una sola nube es un solo lugar donde perderlo todo. Un comando guarda los originales y los datos en otra carpeta, y comprueba cada archivo.

El 23 de diciembre ensayé el desastre: una base vacía y un original borrado de la nube. Volvió idéntico. Hasta que esa segunda copia existe, la app te pide conservar las fotos en tu teléfono.

## Que la use alguien de 60 años

Mi primera versión funcionaba, pero pedía entender demasiado. Lo que cambié no fue el tamaño de la letra:

- **Tres preguntas para empezar**, una por pantalla. Al terminar ya hay una obra con su primera foto.
- **Palabras de todos los días:** "obra" en lugar de "proyecto", "guardada" en lugar de "respaldada".
- **Menos decisiones al subir.** La fecha y la descripción están plegadas, porque casi nunca hay que tocarlas.
- **"Ayuda" escrito con letras**, no solo un icono.

¿Funciona? Todavía no lo sé. Falta lo único que puede responderlo: ver a alguien de esa edad guardar una foto sin que yo diga nada.

## Lo que falta

Cotar está en línea y tiene 50 pruebas automáticas, pero el registro sigue cerrado. Antes de abrirlo quiero usarla en una obra real completa, probarla a fondo en iPhone y Android, y terminar el aviso de privacidad con ayuda legal.

El código es [público para consulta](https://github.com/tinnlaroli/cotar), y en la [página del proyecto](/proyectos/cotar/) hay un video con el recorrido. La casa que sale ahí no existe: la dibujé para no enseñar la de nadie.
