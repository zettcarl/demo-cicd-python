# Guión Completo de Exposición — Integración Continua y Entrega o Despliegue Continuo con GitHub Actions (Python)

- **Universidad:** Universidad Católica Andrés Bello (UCAB) — Facultad de Ingeniería, Escuela de Ingeniería Informática
- **Cátedra:** Fundamentos de Desarrollo de Software
- **Profesor:** Joselito De Sousa
- **Grupo 3:** Carlos Zahalka y Dylan Hernández
- **Duración objetivo:** 17 a 19 minutos (dentro del rango exigido de 15 a 20 minutos, incluyendo demostración)
- **Presentación:** `Presentacion_CICD_GitHub_Actions_v2.pptx` (12 diapositivas · Paleta oficial de GitHub Actions)
- **Proyecto demo:** `demo-app-python/` (**Python 3.12** · `compileall` + `unittest` + `app/build.py` + GitHub Pages)

---

## Distribución Equilibrada del Tiempo (50 % / 50 %)

| Diapositiva | Sección | Responsable | Tiempo |
| :---: | :--- | :--- | :---: |
| 1 | Portada | Carlos y Dylan | 0:30 |
| 2 | Objetivo | Carlos | 1:00 |
| 3 | Problema o necesidad (Knight Capital 2012) | Carlos | 2:00 |
| 4 | Fundamentos: Fábrica de Software y SDLC | Carlos | 2:00 |
| 5 | Automatización: Artefactos, Entrega vs. Despliegue Continuo | Dylan | 2:00 |
| 6 | Funcionamiento: Los 5 componentes de GitHub Actions | Dylan | 2:00 |
| 7 | Funcionamiento: Anatomía del flujo en YAML (Python) | Dylan | 1:30 |
| 8 | Ejemplo práctico: Preparación y contexto (*TaskFlow UCAB* en Python) | Carlos | 1:30 |
| 9 | Demostración en vivo (Pasos 1–4) | Carlos (1 y 4) · Dylan (2 y 3) | 4:00 |
| 10 | Análisis: Ventajas, limitaciones y cuándo usarlo | Dylan | 1:30 |
| 11 | Conclusiones (3 aprendizajes clave) | Carlos | 1:00 |
| 12 | Referencias y versiones utilizadas (Python 3.12) | Dylan | 0:30 |
| **Total** | | **Carlos: ~9:30 · Dylan: ~9:30** | **19:00** |

> **Regla de oro (rúbrica):** No lean las diapositivas palabra por palabra. Las láminas tienen frases cortas de apoyo visual; este guión es para dominar el hilo narrativo y explicarlo con sus propias palabras, mirando al profesor y al salón.
>
> *(Nota opcional: si Carlos prefiere ejecutar él solo los 4 pasos de la demostración en vivo, solo deben cederle a Dylan la Diapositiva 4 para mantener el equilibrio exacto de ~9:30 / ~9:30).*

---

## Guión Diapositiva por Diapositiva

### Diapositiva 1 — Portada *(0:30 · Carlos y Dylan)*
- **Carlos:** «Buenas tardes profesor Joselito y compañeros. Somos el Grupo 3, conformado por Dylan Hernández y mi persona, Carlos Zahalka. Hoy les vamos a explicar qué es la **Integración Continua** y la **Entrega o Despliegue Continuo** usando **GitHub Actions**, y cómo pasar del clásico *"en mi máquina sí funciona"* a publicar código de forma automática y segura en producción.»
- **Dylan:** «Buenas tardes a todos. La idea es verlo de forma práctica, con casos de la vida real y una demostración en vivo al final construida en **Python**.»

---

### Diapositiva 2 — Objetivo *(1:00 · Carlos)*
- **Carlos:** «Para que sepan exactamente qué se van a llevar hoy, tenemos tres objetivos claros:
  1. Primero, entender **qué problema real resuelve CI/CD** y dónde encaja dentro del **SDLC**, es decir, el Ciclo de Vida de Desarrollo de Software *(Software Development Life Cycle)*.
  2. Segundo, conocer los **cinco componentes de GitHub Actions** y distinguir claramente entre **Entrega Continua** y **Despliegue Continuo**, que a veces se confunden.
  3. Y tercero, no quedarnos solo en teoría: vamos a **ejecutar y verificar en vivo** un flujo en **Python** que, con un simple `git push`, prueba, compila y publica una aplicación web automáticamente.»

---

### Diapositiva 3 — Problema o necesidad: Caso Knight Capital *(2:00 · Carlos)*
- **Carlos:** «Antes de hablar de herramientas, preguntémonos: *¿por qué existe todo esto?* Imaginen la forma tradicional de trabajar: cada desarrollador programa por su cuenta durante semanas, al final intentan juntar todo el código y empiezan los conflictos. Además, para subir la aplicación al servidor, alguien se conectaba manualmente por **SSH** —*Secure Shell*, el protocolo de acceso remoto a servidores— y copiaba archivos uno por uno.
- ¿Qué pasa cuando dependemos de pasos manuales? Que somos humanos y nos equivocamos. Por eso existía el miedo a desplegar un viernes por la tarde.
- Y esto no es exageración; veamos un caso real famoso en la ingeniería de software: **Knight Capital**, en agosto de 2012. Era una de las firmas financieras más grandes de Estados Unidos. Su sistema de compras bursátiles corría en **8 servidores**. Una noche, un técnico actualizó manualmente el código en **7 servidores**, pero **se le olvidó el octavo**.
- Cuando abrió la bolsa a la mañana siguiente, los 7 servidores nuevos funcionaron bien, pero el servidor número 8 ejecutó código viejo que tenía un fallo latente. En apenas **45 minutos**, la empresa perdió **440 millones de dólares** y prácticamente quebró.
- ¿La lección? Automatizar pruebas y despliegues no es un lujo para empresas gigantes: es lo que elimina el error humano repetitivo.»

---

### Diapositiva 4 — Fundamentos: La fábrica de software automatizada *(2:00 · Carlos)*
- **Carlos:** «Para entender **CI/CD** de manera sencilla, imaginemos que construimos una **fábrica de software automatizada**, donde el código que escribimos es la materia prima y la aplicación que usa el cliente es el producto final. Esta fábrica tiene dos departamentos principales:
- El primero es **CI**, siglas de **Integración Continua** (*Continuous Integration*). Piensen en CI como el **departamento de Control de Calidad**. Cada vez que un desarrollador sube cambios al repositorio compartido, el sistema automáticamente integra el código, lo compila y corre pruebas automáticas para asegurarse de que las piezas encajan sin romper nada que ya funcionaba. Así detectamos errores en minutos y no semanas después.
- El segundo departamento es **CD**, siglas de **Entrega Continua** (*Continuous Delivery*) o **Despliegue Continuo** (*Continuous Deployment*). Es el **departamento de Logística y Despacho**: toma ese código ya verificado por calidad, lo empaqueta correctamente y lo lleva a los servidores de forma repetible y sin intervención manual propensa a fallos.
- Si miramos el diagrama de abajo, vemos cómo encaja directamente en el **SDLC**: el equipo planifica y codifica; luego **CI** automatiza compilar y probar, y **CD** automatiza empaquetar y desplegar antes de pasar a operación. Ahora Dylan les explicará qué ocurre exactamente en esa automatización y cuál es la diferencia entre las dos "CD".»

---

### Diapositiva 5 — Automatización: Artefactos, Entrega Continua vs. Despliegue Continuo *(2:00 · Dylan)*
- **Dylan:** «Gracias, Carlos. Cuando armamos un flujo o *pipeline* automatizado, seguimos dos reglas clave de la industria:
  1. Primero, ir **de lo barato a lo caro**, conocido como *Fail Fast* (fallar rápido). Ejecutamos primero revisiones de sintaxis que tardan segundos; luego las pruebas unitarias. Si algo falla ahí, el proceso se detiene al instante sin gastar tiempo ni recursos compilando código malo.
  2. Segundo, el concepto de **artefacto único e inmutable**: si las pruebas pasan, compilamos el proyecto **una sola vez** y generamos un paquete cerrado —por ejemplo, una carpeta `dist/` o una imagen de Docker—. Ese mismo paquete probado es el que viaja primero a un entorno de pruebas (*staging*) y luego a producción, evitando diferencias entre entornos.
- Ahora, ¿cuál es la diferencia entre **Entrega Continua** y **Despliegue Continuo**? Es un solo detalle, pero muy importante:
  - En **Entrega Continua** (*Continuous Delivery*), el artefacto pasa todas las pruebas y queda **100 % listo**, pero espera la **aprobación manual** de un responsable (un clic) antes de salir a producción. Es ideal en bancos, hospitales o lanzamientos que deben coordinarse con negocio o marketing.
  - En **Despliegue Continuo** (*Continuous Deployment*), quitamos ese botón manual: si todas las pruebas automáticas salen en verde, el código se publica **automáticamente** para los usuarios. Esto es común en plataformas web modernas o aplicaciones **SaaS** —*Software as a Service*— que lanzan mejoras varias veces al día. Y si algo saliera mal en producción, como cada versión es un artefacto trazable, podemos hacer un *rollback* (volver a la versión estable anterior) en segundos.»

---

### Diapositiva 6 — Funcionamiento: Los 5 componentes de GitHub Actions *(2:00 · Dylan)*
- **Dylan:** «Existen varias herramientas para hacer esto, como Jenkins en servidores propios o GitLab CI. Hoy nos enfocamos en **GitHub Actions** porque corre nativamente en la nube, justo al lado de nuestro repositorio.
- Para dominarlo solo hay que entender **cinco componentes** que se relacionan como ven en el diagrama, de izquierda a derecha:
  1. **Evento (*Event*):** es el disparador que despierta la automatización. Por ejemplo, un `push` a la rama `main`, abrir un **PR** (*Pull Request*), un horario programado (`schedule`) o un botón manual (`workflow_dispatch`).
  2. **Workflow:** es el archivo de configuración guardado en `.github/workflows/`. Se escribe en **YAML** (*YAML Ain't Markup Language*), un formato de texto muy fácil de leer por humanos. Ahí declaramos toda la receta del proceso.
  3. **Jobs (Trabajos):** dentro de un workflow dividimos el trabajo en bloques llamados *jobs*, como `ci-test` y `build/deploy`. Por defecto corren en paralelo para ser más rápidos, pero podemos encadenarlos con la palabra `needs` para exigir que uno termine bien antes de arrancar el siguiente.
  4. **Steps (Pasos):** son las instrucciones individuales dentro de un job que sí se ejecutan en orden secuencial: pueden ser acciones reutilizables (`uses`, como `actions/setup-python@v7`) o comandos de consola (`run`, como `python -m compileall` y `python -m unittest`).
  5. **Runner:** es la máquina virtual limpia en la nube —como `ubuntu-latest`— donde GitHub ejecuta cada job y que se destruye al terminar, garantizando que nunca quede basura de ejecuciones viejas ni diferencias entre máquinas.»

---

### Diapositiva 7 — Funcionamiento: Anatomía del flujo en YAML (Python) *(1:30 · Dylan)*
- **Dylan:** «Para que vean que esto no es magia complicada, aquí tienen la estructura real de nuestro archivo `.github/workflows/ci-cd.yml` en 20 líneas esenciales. Quiero resaltar tres decisiones de diseño que tomamos aquí:
  - Primero, en `on:`, configuramos el flujo para ejecutarse tanto en `pull_request` como en `push` a `main`. ¿Por qué? Porque si un compañero propone un cambio en un PR, las pruebas de Python corren para validarlo, pero **no** se despliega hasta que ese cambio se fusiona a `main`.
  - Segundo, observen las líneas en rojo: `needs: ci-test` y `needs: build-artifact`. Ese es nuestro escudo *Fail Fast*: primero corre `compileall` para revisar la sintaxis de todos los módulos Python y luego `unittest` para las pruebas unitarias; si una sola prueba falla, los jobs siguientes ni siquiera se ejecutan y jamás publicamos código roto.
  - Tercero, usamos acciones oficiales de GitHub fijando su versión mayor (`@v7` y `@v5`), lo que nos da seguridad y reproducibilidad.
- Ahora le doy el pase a Carlos para presentar el caso práctico en Python y pasar a la demostración en vivo.»

---

### Diapositiva 8 — Ejemplo práctico: Preparación y contexto (*TaskFlow UCAB* en Python) *(1:30 · Carlos)*
- **Carlos:** «Para demostrar todo esto en un caso concreto usando el lenguaje con el que trabajamos en la carrera, creamos **TaskFlow UCAB**, una aplicación web interactiva para gestionar las tareas y entregas de esta materia, construida y validada con **Python 3.12**.
- Siguiendo un enfoque de ingeniería, dejemos claros tres puntos antes de ejecutarla:
  1. **¿Qué problema resuelve?** Si actualizamos esta web manualmente subiendo archivos, es fácil olvidar alguno o romper la lógica Python que valida versiones y calcula el porcentaje de avance sin darnos cuenta.
  2. **¿Qué necesita para funcionar?** Un repositorio en GitHub con **Python 3.12** usando solo su librería estándar (*stdlib*), **5 pruebas unitarias** escritas con el módulo nativo `unittest`, nuestro script compilador `app/build.py` que genera la carpeta `dist/`, el archivo YAML del workflow y **GitHub Pages** habilitado como servidor web.
     *(Justificación técnica clave)*: Elegimos deliberadamente **cero dependencias externas** (sin `pip install` pesados) para que el flujo sea ultrarrápido en clase (~25 segundos), transparente y libre de fallos de paquetes de terceros.
  3. **¿Cuál es el resultado esperado?** Al editar la versión en `app/config.py` y hacer `git push`, GitHub Actions debe validar sintaxis, pasar las 5 pruebas `unittest`, compilar el artefacto `dist/` con la versión de Python, el número de *build* y el *commit*, y actualizar automáticamente la página pública en vivo.»

---

### Diapositiva 9 — Demostración en Vivo y Verificación *(4:00 · Carlos y Dylan)*
> **Nota de coordinación:** Presenten brevemente los 4 pasos en la lámina (20 segundos) y luego cambien con `Alt + Tab` a **VS Code** y al **navegador** (donde ya deben tener abiertas 2 pestañas: la pestaña **Actions** del repo en GitHub y la **URL pública de GitHub Pages** mostrando `v1.0.0`).

- **Paso 1 — Puesta en funcionamiento (Carlos · ~1:00):**
  - Muestra la página pública actual en GitHub Pages: *"Fíjense que actualmente producción muestra la versión `v1.0.0` y el mensaje inicial."*
  - Cambia a VS Code, abre `app/config.py`, cambia `APP_VERSION = "1.0.0"` a `"1.1.0"` y cambia `RELEASE_BANNER` a `"Versión 1.1.0 compilada con Python y desplegada en vivo en clase"`.
  - Guarda y ejecuta en la terminal de VS Code:
    ```bash
    git add app/config.py
    git commit -m "feat: actualizar TaskFlow Python a v1.1.0 en vivo"
    git push origin main
    ```
  - *"Listo, solo hicimos un `git push`. No tocamos ningún servidor ni subimos archivos a mano. Dylan, muéstranos qué disparó GitHub."*

- **Paso 2 — Funcionamiento principal (Dylan · ~1:15):**
  - Cambia al navegador en la pestaña **Actions** de GitHub y hace clic en la ejecución recién creada (*feat: actualizar TaskFlow Python a v1.1.0 en vivo*).
  - Señala el grafo visual en pantalla: *"Aquí vemos en tiempo real cómo el evento `push` disparó nuestro workflow. Primero corre `1. Integración Continua (compileall y unittest)` en un runner `ubuntu-latest` con Python 3.12. Observen cómo `build-artifact` espera en cola gracias a `needs`."*
  - Espera unos segundos a que aparezcan los checks verdes (`ci-test` → `build-artifact` → `deploy-pages`).

- **Paso 3 — Verificación de logs y artefacto (Dylan · ~1:00):**
  - Entra al job `1. Integración Continua` y expande el paso `Ejecutar pruebas unitarias automatizadas`: *"Aquí está la evidencia en los logs: las 5 pruebas unitarias pasaron (`Ran 5 tests in 0.001s — OK`), incluyendo la validación del formato de versión SemVer."*
  - Vuelve al resumen del workflow (`Summary`) y señala la sección **Artifacts**: *"Y aquí abajo vemos el artefacto `github-pages` compilado por `python -m app.build` dentro de `dist/`, listo e inmutable, que fue exactamente lo que publicó `deploy-pages`."*

- **Paso 4 — Verificación en producción (Carlos · ~0:45):**
  - Cambia a la pestaña de la URL pública en GitHub Pages y recarga (`Ctrl + F5`).
  - Señala en pantalla: *"¡Y ahí lo tienen! En menos de un minuto, sin copiar un solo archivo manualmente, producción ya muestra la insignia verde **`v1.1.0`**, el nuevo banner de clase, y fíjense en el pie de página: **`Python 3.12 · Build # · Commit SHA`** coinciden exactamente con la ejecución de GitHub Actions que acaba de mostrarnos Dylan."*
  - Regresan a la Diapositiva 10.

---

### Diapositiva 10 — Análisis: Ventajas, limitaciones y cuándo conviene usarlo *(1:30 · Dylan)*
- **Dylan:** «Ahora bien, seamos críticos. ¿Por qué esto mejora tanto la experiencia?
  - **Para el desarrollador:** elimina el estrés de los despliegues manuales, da *feedback* en minutos sobre si rompiste algo y deja un historial auditable donde siempre sabes qué commit está en producción.
  - **Para el usuario final:** recibe correcciones de errores y mejoras continuamente, con menos fallos.
- Sin embargo, también hay **limitaciones y errores comunes** —eso que en los videos llamaban *"lo estás haciendo mal"*—:
  - Si armas un pipeline pero **no escribes pruebas reales**, lo único que logras es desplegar errores mucho más rápido.
  - Si tus pruebas son inestables (*flaky tests*, que a veces pasan y a veces fallan sin cambiar código), el equipo pierde confianza y termina ignorándolas.
  - Además, hay una curva inicial de configuración y, en repositorios privados, GitHub Actions tiene un límite de minutos gratuitos al mes.
- Entonces, **¿dónde y cuándo conviene usarlo?**
  - **Sí conviene** en proyectos en equipo, aplicaciones web, APIs o cualquier software que vaya a producción y reciba actualizaciones frecuentes.
  - **No es prioritario** para un script rápido de un solo uso o un prototipo local que nunca tendrá usuarios ni mantenimiento.»

---

### Diapositiva 11 — Conclusiones *(1:00 · Carlos)*
- **Carlos:** «Para cerrar, resumimos todo en tres aprendizajes clave alineados con nuestros objetivos iniciales:
  1. **Automatizar protege el producto y al equipo:** CI/CD convierte el despliegue en un proceso repetible y elimina fallos humanos costosos como el que vimos con Knight Capital.
  2. **GitHub Actions centraliza el ciclo junto al código:** con sus cinco componentes —eventos, workflows, jobs, steps y runners— podemos validar, generar artefactos y desplegar desde un mismo lugar.
  3. **La automatización solo es tan buena como tus pruebas:** mejora enormemente la experiencia del equipo y del usuario final, siempre que esté respaldada por disciplina técnica y pruebas confiables.»

---

### Diapositiva 12 — Referencias y Versiones Utilizadas *(0:30 · Dylan)*
- **Dylan:** «Toda la teoría y la configuración que mostramos hoy está respaldada en documentación oficial de **GitHub Docs**, la documentación oficial de **Python 3.12**, el artículo seminal de **Martin Fowler** sobre Integración Continua, el reporte oficial de la **SEC** sobre Knight Capital y los recursos audiovisuales consultados. A la derecha dejamos documentadas las versiones exactas utilizadas en la demostración (`ubuntu-latest`, Python 3.12, `actions/checkout@v7`, `actions/setup-python@v7`, `upload-pages-artifact@v5` y `deploy-pages@v5`).
- Muchas gracias por su atención, profesor y compañeros. Quedamos atentos a cualquier pregunta.»

---

## Banco de Preguntas Probables del Profesor (Para asegurar 4/4 en Dominio y 3/3 en Teoría-Práctica)

1. **¿Cómo convertirían este mismo flujo de Despliegue Continuo en Entrega Continua?**
   - *Respuesta:* En GitHub → `Settings` → `Environments` → `github-pages`, activamos **Required reviewers** (revisores obligatorios). Así el workflow corre CI, compila el artefacto y se pausa esperando un clic de aprobación humana antes de ejecutar el job `deploy-pages`.
2. **¿Qué pasa si alguien sube código Python con un error de sintaxis o escribe una versión inválida como `"v1"` en `app/config.py`?**
   - *Respuesta:* El job `ci-test` ejecuta primero `python -m compileall -q app tests` (error de sintaxis) y luego `python -m unittest discover -s tests -v` (donde `test_app_version_cumple_formato_semver` valida el formato `X.Y.Z`). Al fallar, devuelve código de salida distinto de 0, marca el workflow en rojo y, gracias a `needs: ci-test`, los jobs `build-artifact` y `deploy-pages` se cancelan. Producción permanece intacta.
3. **¿Por qué eligieron GitHub Actions y no Jenkins, y por qué Python librería estándar en lugar de instalar `pytest` o frameworks pesados?**
   - *Respuesta:* GitHub Actions no requiere mantener un servidor propio (corre gestionado en la nube junto al código y usa OIDC / tokens temporales sin guardar claves largas). Y elegimos Python 3.12 con `compileall` y `unittest` nativos para que las pruebas corran en milisegundos sin depender de `pip install` ni de paquetes de terceros durante la demostración en vivo (en proyectos grandes sí se suelen sumar `pytest` o `ruff`).
4. **¿Para qué sirve la sección `permissions:` y `concurrency:` en el YAML?**
   - *Respuesta:* `permissions:` aplica el principio de menor privilegio, dando al token temporal solo lectura del código y escritura en GitHub Pages (`pages: write`, `id-token: write`). `concurrency:` evita que dos `push` seguidos desplieguen al mismo tiempo y corrompan la publicación.
5. **¿Por qué usan `ubuntu-latest` y qué es exactamente un Runner?**
   - *Respuesta:* Un Runner es una máquina virtual efímera que GitHub aprovisiona en la nube para ejecutar cada job desde cero y destruye al terminar. Así evitamos el problema de *"en mi máquina sí funciona"*. (En empresas con redes privadas también existen *self-hosted runners* propios).
6. **¿Qué es un artefacto y por qué no compilar de nuevo al desplegar?**
   - *Respuesta:* Un artefacto es el paquete compilado final (en nuestro caso el contenido de `dist/` generado por `app/build.py`). Compilar una sola vez y desplegar exactamente ese artefacto inmutable garantiza que lo que llega a producción es idéntico a lo que pasó las pruebas.
7. **¿Por qué el job `deploy-pages` tiene la condición `if: github.ref == 'refs/heads/main' && github.event_name != 'pull_request'`?**
   - *Respuesta:* Para permitir que los Pull Requests ejecuten el CI y la compilación como control de calidad previo, pero impedir que código no fusionado todavía en `main` se publique en producción.
8. **¿Qué harían si un cambio pasa las pruebas pero genera un problema inesperado en producción?**
   - *Respuesta:* Gracias a Git y al historial de artefactos/commits en GitHub Actions, podemos hacer un `git revert` del commit problemático y subirlo para que el propio pipeline re-despliegue la versión estable anterior (rollback automatizado), o usar estrategias progresivas como *Canary* o *Blue-Green* en sistemas críticos.

---

## Checklist Final contra la Rúbrica UCAB (20 puntos)

- [x] **Dominio y precisión (4 pts):** Todas las siglas definidas la primera vez (`SDLC`, `SSH`, `CI`, `CD`, `SaaS`, `PR`, `YAML`, `LTS`) y banco de 8 respuestas preparado.
- [x] **Organización del contenido (2 pts):** 12 diapositivas siguiendo exactamente el orden sugerido (Portada → Objetivo → Problema → Fundamentos → Funcionamiento → Ejemplo práctico → Análisis → Conclusiones → Referencias).
- [x] **Calidad visual (2 pts):** Paleta consistente oficial de **GitHub Actions (Primer)**, alto contraste para proyector, tipografía amplia y legible, diagramas vectoriales limpios.
- [x] **Ejecución del ejemplo práctico (6 pts):** Contexto claro (1 pt), puesta en marcha con `git push` (2 pts), flujo completo en Python `ci-test → build-artifact → deploy-pages` (2 pts), verificación en logs `unittest` + artefacto + sitio web con `Python 3.12`, `Build #` y `Commit SHA` (1 pt).
- [x] **Explicación y relación teoría-práctica (3 pts):** Cada elemento del YAML y la arquitectura de *TaskFlow UCAB* en Python justificados explícitamente.
- [x] **Comunicación y manejo del tiempo (2 pts):** 17–19 min cronometrados, participación equilibrada 50/50 entre Carlos Zahalka y Dylan Hernández.
- [x] **Fuentes y referencias (1 pt):** Documentación oficial de GitHub y Python 3.12 priorizada + versiones exactas de todas las herramientas listadas en la Diapositiva 12.
