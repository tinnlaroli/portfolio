---
title: 'Volver a levantar KALEV dos años después: lo que hice bien y lo que hoy haría distinto'
description: 'Mi primer proyecto pensado en sus usuarios: VARK, juegos en Android y un panel en Angular. Lo reviví en local para el portafolio y revisé nuestro código con ojos de ahora.'
date: 2026-12-14
tags: [KALEV, Angular, Node.js, Retrospectiva]
translationKey: kalev-revisited
accent: pink
---

KALEV fue el proyecto de mi quinto cuatrimestre del TSU y llegó a ExpoCiencias Estatal 2024. Lo construimos entre cuatro: María José Bazán Águila, Fernanda Pacheco Banda, Aarón Ochoa Ramírez y yo. Quería mostrarlo en este portafolio con algo más que un logo, pero la API que tenía desplegada ya no existe y en ninguno de los repositorios venía el esquema de la base de datos.

Así que hice lo que haría con un sistema heredado de alguien más: leer el código hasta poder levantarlo. Este artículo cuenta qué era KALEV, cómo lo reviví para tener capturas reales en este portafolio y qué vi al leer código que escribimos hace dos años.

## La idea

No todos aprendemos igual. El modelo **VARK** divide las preferencias de aprendizaje en cuatro estilos: visual, auditivo, lector-escritor y kinestésico. No es una verdad absoluta sobre cómo funciona el cerebro, pero es una herramienta que un docente entiende en minutos y que se traduce directo en tipos de actividad.

KALEV quería ayudar a que menos estudiantes abandonaran la escuela con tres piezas:

- **Una app Android con juegos educativos**, donde cada partida queda registrada.
- **Un panel web en Angular** para que dirección y docentes crearan grupos, asignaran actividades y generaran reportes.
- **Una API en Node.js con PostgreSQL** que unía todo, con más de cien endpoints documentados en Swagger.

## Medir cada partida

La parte que más me sigue gustando es la de datos. Cada vez que un estudiante juega, la API guarda el puntaje, el tiempo, los intentos y el porcentaje de avance. Además existe una tabla de estrategias de enseñanza asociadas a cada estilo y un historial de qué estrategia se recomendó a cada estudiante con qué efectividad.

La idea era cerrar el ciclo: si a un estudiante kinestésico le va mejor con actividades de material concreto, el docente debería verlo en sus reportes, no adivinarlo.

Para que los estudiantes regresaran, los juegos daban monedas que se canjeaban en una tienda dentro de la app por objetos para decorar a su mascota. Gamificación sencilla, pensada para que practicar se sintiera como jugar.

## Revivirlo sin esquema

Sin un archivo SQL, la única fuente de verdad era el código. Recorrí los modelos de la API y anoté cada tabla y columna que usaban sus consultas: `usuarios`, `docentes`, `director`, `grupos`, `estudiantes`, `actividades` y las relaciones entre ellas. Con eso escribí un esquema mínimo y lo llené con datos inventados: una directora de prueba, tres docentes, cuatro grupos y diez estudiantes con nombres y correos ficticios.

Después:

1. Levanté PostgreSQL en un contenedor de Docker.
2. Instalé las dependencias de la API y la arranqué apuntando a esa base.
3. Cambié la URL de la API en el build de Angular, que todavía apuntaba al servidor viejo.
4. Inicié sesión y capturé el panel.

Las capturas que hoy están en la [página de KALEV](/proyectos/kalev/) salieron de ahí. Me tomó una tarde, y fue un buen recordatorio de por qué vale la pena versionar el esquema junto con el código.

## Lo que hice bien

- **Separar en piezas desde el inicio.** App, panel y API por separado nos dejó a los cuatro trabajar en paralelo sin pisarnos.
- **Roles en el token.** El JWT lleva el rol y cada ruta lo valida. Dirección, docentes, tutores y estudiantes ven cosas distintas.
- **Documentar con Swagger.** Con más de cien rutas repartidas entre varias personas, poder probarlas desde el navegador nos ahorró muchísimas preguntas.

## Lo que hoy haría distinto

Leer código propio de hace dos años es humilde. Estas son decisiones que tomamos como equipo y que hoy tomaría distinto:

- **Las contraseñas se comparaban en texto plano.** El login buscaba al usuario y comparaba la contraseña tal cual. Hoy la guardaría con un hash lento como bcrypt o argon2, y nunca la devolvería en la respuesta.
- **El esquema no estaba en el repositorio.** La base vivía solo en el servidor. Hoy lo versionaría junto al código (con migraciones, idealmente) para que cualquiera pueda levantar el sistema con un comando.
- **La URL de la API estaba fija en el build.** Cambiar de servidor obligaba a recompilar. Hoy la leería de una configuración en tiempo de ejecución.
- **Faltaban pruebas.** Con más de cien endpoints, unas cuantas pruebas automáticas de las rutas principales habrían detectado errores antes de la feria.

Nada de esto me avergüenza. Es exactamente el tipo de cosas que uno aprende construyendo, y KALEV fue donde las aprendí. Varias de esas lecciones ya están aplicadas en [SMARTUR](/proyectos/smartur/), donde las contraseñas van con hash, el esquema está versionado en el repositorio, todo levanta con Docker Compose y la configuración vive en variables de entorno.

## Por qué sigue en mi portafolio

Porque fue el primer proyecto donde pensé primero en quién lo iba a usar y después en la tecnología. Esa forma de trabajar es la que después llevé a SMARTUR y a WELLTUR, y es la que quiero seguir usando.
