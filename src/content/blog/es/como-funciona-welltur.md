---
title: 'Cómo funciona WELLTUR: recomendar bienestar sin fingir que somos psicólogos'
description: 'Por dentro del módulo de bienestar de SMARTUR: 137 encuestas, 1,121 negocios locales, un modelo bayesiano y una regla: el estrés solo reordena lo que tú pediste.'
date: 2026-12-14
tags: [WELLTUR, SMARTUR, Datos, Python]
translationKey: how-welltur-works
accent: green
---

WELLTUR es el proyecto con el que logramos el pase a MILSET Brasil 2027. La historia de cómo llegamos está en [mi camino en ExpoCiencias](/blog/mi-camino-en-expociencias/). Este artículo es la otra mitad: cómo funciona por dentro y por qué lo construimos así.

La idea cabe en una frase: **recomendar experiencias de bienestar en las Altas Montañas de Veracruz según lo que buscas y cómo te has sentido**. Lo difícil estaba en hacerlo sin prometer de más.

## No empezamos de cero

WELLTUR no es una app aparte. Vive dentro de [SMARTUR](/proyectos/smartur/), la plataforma de turismo que ya teníamos: cuentas, catálogo de prestadores, API, panel de gestión y app en Flutter.

Eso fue una decisión deliberada. Hacer otra app habría significado dos sistemas que mantener, dos registros y dos catálogos que se desincronizan. Como módulo, WELLTUR solo agrega dos cosas encima: un cuestionario y un ranking de bienestar. Cada mejora de SMARTUR le llega gratis.

## Primero, preguntarle a la gente

Antes de escribir un modelo hicimos una encuesta a turistas: 139 respuestas, **137 válidas**. Preguntamos qué les ayudaría a descansar y qué tan seguido se habían sentido estresados el último mes.

Lo que salió:

- **64 %** busca cascadas, ríos y naturaleza para descansar, y **60 %** caminatas en bosque y montaña.
- Entre quienes reportaron estrés frecuente, **49 %** eligió relajación, meditación o respiración. Entre quienes tenían estrés bajo o moderado, **37 %**.

Esa diferencia era nuestra hipótesis: a más estrés, más búsqueda de relajación. El modelo de preferencias le da una razón de momios de **1.74** por cada desviación estándar de estrés (IC 95 % 1.18–2.56, con corrección por comparaciones múltiples).

Y aquí está lo que más cuidamos al presentarlo: **es una asociación, no una regla**. El estudio internacional COVIDiSTRESS, con 6,224 participantes mexicanos, apunta en la misma dirección, pero eso no significa que a cada persona estresada le convenga meditar.

## La regla de oro: el estrés solo reordena

De ahí salió la decisión de diseño más importante de todo el proyecto. **Lo que eliges pesa más que el estrés.**

El cuestionario tiene cinco pasos:

1. **¿Cómo te has sentido?** La escala de estrés percibido.
2. **¿Qué buscas en este viaje?** Hasta tres opciones en orden de importancia: descansar, conectar con la naturaleza, mantenerte activo, aprender, explorar comida local y otras.
3. **¿Cómo te gustaría vivirlo?** Opcional: naturaleza, movimiento, mente-cuerpo, experiencia culinaria, cultura o autocuidado.
4. **¿Cuánto esfuerzo físico?** Primero aparece lo que no pide más que eso.
5. **¿Dónde buscas?** Las Altas Montañas o cualquier parte de México.

El estrés nunca agrega cosas que no pediste ni quita las que sí. Solo cambia el orden de lo que ya cumple con tus preferencias. Si dices que quieres explorar comida local, WELLTUR no te va a mandar a un retiro de meditación por haber marcado estrés alto.

## La escala de estrés es opcional

Usamos la PSS-10, una escala validada de estrés percibido, con licencia para este uso. Pero una escala validada no es un diagnóstico, y una app de turismo no es un consultorio.

Por eso:

- **Se puede omitir.** Hay un "Prefiero no responder" desde el primer momento. Si lo eliges, la app ordena con lo que la mayoría prefiere en la región. Si la gente siente que le estás haciendo un examen psicológico para buscar una cascada, se va.
- **Se pide una sola vez.** Se guarda solo con consentimiento, y la siguiente vez la app te dice que ya la contestaste y usa esa respuesta en lugar de volver a preguntar.
- **No se queda en un número.** Junto a la escala hay un recordatorio de que, si te sientes rebasado, existe una línea de ayuda que atiende las 24 horas. Ninguna recomendación turística sustituye eso.

## Un catálogo que no inventamos

Para recomendar lugares reales necesitábamos datos reales. El catálogo sale del **DENUE del INEGI**, el directorio oficial de negocios de México. Filtramos los municipios de las Altas Montañas por código de actividad (SCIAN) y marcamos las MiPyMEs.

Resultado: **1,121 negocios locales en 48 municipios**. Todo el proceso (descarga, limpieza, filtros y unión con la encuesta) es un ETL en Python con pandas.

Las etiquetas de bienestar (por ejemplo "naturaleza" o "tranquilo") se proponen con reglas a partir del giro y la descripción. No son perfectas, así que la app las muestra como **"por verificar"**. Preferimos decir eso que fingir una precisión que no tenemos.

## Por qué un modelo bayesiano jerárquico

Con 137 respuestas y ocho tipos de experiencia, estimar el efecto del estrés para cada tipo por separado deja varios efectos muy ruidosos. Con un modelo normal, esos efectos inestables o se descartan o se creen de más.

Un modelo jerárquico hace algo más sensato: supone que los efectos de los ocho tipos vienen de una distribución común. Los efectos con poca evidencia se "encogen" hacia el promedio en lugar de desaparecer o exagerarse. Es justo lo que necesitas cuando tienes pocos datos y no quieres engañarte.

Lo comparamos contra la recomendación más simple posible (lo más popular) con validación cruzada por persona, midiendo nDCG@3 y log-loss. Si un modelo complicado no le gana a "lo más popular", no vale la pena.

## ¿Acierta?

Hicimos una evaluación fuera de línea con 126 personas reales. El sistema solo conocía su respuesta de estrés y comparamos lo que recomendaba con lo que cada persona eligió en la encuesta:

- **Precision@5 de 0.80 contra 0.34 al azar.** De cinco lugares recomendados, cuatro coinciden con lo que la persona quería; al azar, menos de dos. La diferencia es significativa (Wilcoxon p < 0.001).
- **100 %** de los lugares en el top 5 son MiPyMEs locales, que era uno de los objetivos del proyecto.

Después, 50 personas usaron la app y contestaron una encuesta de percepción: **96 %** calificó con 4 o 5 la claridad de la información y la satisfacción general, y **94 %** la volvería a usar. Esto mide lo que la gente dice, no visitas reales, y lo presentamos así.

## Cada sugerencia explica su porqué

Una recomendación de bienestar sin explicación genera desconfianza, sobre todo si usa algo tan personal como el estrés. Cada tarjeta dice qué preferencia tuya cumple y de dónde viene el dato del lugar.

Si quieres verlo funcionando, en la [página de WELLTUR](/proyectos/welltur/) hay un video de la app recorriendo el cuestionario completo, el diagrama de arquitectura y las gráficas de resultados.

## Lo que aprendí

- **Decir lo que no sabes también es parte del producto.** "Es una asociación" y "por verificar" suenan menos impresionantes que un porcentaje, pero son lo que hace que alguien confíe en una recomendación sobre algo tan personal.
- **Un modelo sencillo bien evaluado le gana a uno complejo sin evaluar.** La mitad del trabajo fue diseñar cómo medir, no el modelo.
- **Un equipo de TI y Turismo ve cosas distintas.** Del lado técnico es fácil pensar en lugares como filas de una tabla; trabajar con Turismo nos obligó a pensar en experiencias, en el lenguaje del turista y en a quién le llega el beneficio.
