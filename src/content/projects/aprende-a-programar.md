---
order: 5
title:
  es: Aprende a programar
  en: Learn to code
repoName: aprende-a-programar
stack: [Laravel, PHP, Vue, Inertia, Java, Docker, Python, PHPUnit, GitHub Actions]
private: true
cover: ../../assets/aprende-a-programar/correccion.png
coverAlt:
  es: "Corrección automática de un ejercicio: el enunciado a la izquierda y, a la derecha, 3 de 5 casos correctos; en el caso 1 se esperaba «Aprobados: 3 de 5» y el programa dio «Aprobados: 2 de 5» (intento ficticio)"
  en: "Automatic grading of an exercise: the statement on the left and, on the right, 3 of 5 cases correct; case 1 expected «Aprobados: 3 de 5» and the program printed «Aprobados: 2 de 5» (fictitious attempt)"
gallery:
  - src: ../../assets/aprende-a-programar/lista.png
    alt:
      es: "Lista de ejercicios de la lección «Acumular y contar»: los resueltos con sus estrellas, el siguiente marcado y el resto con candado (progreso ficticio)"
      en: "Exercise list of the «Acumular y contar» lesson: the solved ones with their stars, the next one highlighted and the rest locked (fictitious progress)"
  - src: ../../assets/aprende-a-programar/editor.png
    alt:
      es: "Pantalla de un ejercicio: el enunciado con sus ejemplos y el editor con un programa a medio escribir, los botones Ejecutar y Comprobar y la consola"
      en: "An exercise screen: the statement with its examples and the editor with a half-written program, the Run and Check buttons and the console"
es:
  summary: "Itinerario de Java con corrección automática: el alumno escribe código en el navegador y un runner en Laravel lo compila y lo prueba con casos visibles y ocultos."
  highlights:
    - value: "1.009"
      label: "ejercicios con corrección automática, validados uno a uno"
      ref: 1
    - value: "66"
      label: "tests de la plataforma, que compilan y ejecutan Java de verdad"
      ref: 2
  tagline: Web para aprender Java paso a paso, en 10 fases. El alumno escribe en un editor en el navegador; un runner en Laravel compila su código, lo ejecuta con cada caso de prueba y le enseña qué salida se esperaba y cuál ha dado.
  achievements:
    - text: "1.009 ejercicios de seis tipos (predecir, corregir, completar, ordenar, modificar y escribir), repartidos en 10 fases. Un validador en Python compila y ejecuta la solución de cada ejercicio contra todos sus casos: 1.009 correctos y 0 con errores. La CI de GitHub Actions repite esa validación en cada cambio del contenido. Los enunciados los redacté con Claude, por bloques, y cada uno pasa ese validador."
      source: "medido con contenido/validar.py, en local y en la CI (1.009 correctos, 0 con errores); recuento de los ejercicio.yaml con git ls-files"
    - text: "66 tests de la plataforma con PHPUnit. Los del runner, JUnit y JDBC no simulan nada: compilan y ejecutan Java con el JDK, como en producción."
      source: "medido: 66 pasan y 0 fallan (sin el grupo lento, que corrige las 1.009 soluciones a través de la web)"
    - text: "Imagen Docker en tres etapas (front con Node, dependencias con Composer y una final con PHP 8.4 y el JDK 25). Comprueba la suma SHA-1 de los jar de JUnit y SQLite y ejecuta el código de los alumnos con un usuario sin privilegios. Está desplegada en Render."
      source: "comprobado en el Dockerfile; la web desplegada responde, con contraseña"
  decision:
    title: Compilar una vez y ejecutar cada caso por separado
    body:
      - "Corregir un ejercicio es compilar el código del alumno y ejecutarlo con cada caso de prueba. Con java Main.java, Java recompila en cada ejecución. El runner compila una vez con javac y ejecuta cada caso con java -cp, en su propia carpeta de trabajo. En mi equipo, cada caso pasa de unos 0,45 s a unos 0,09 s."
      - "Cada proceso tiene límites: 20 s para compilar, 5 s por caso, 256 MB de memoria y 20.000 caracteres de salida. La salida se lee a medida que llega y se corta si crece, así que un bucle infinito que imprime no llena la memoria. Java recibe solo las variables de entorno que necesita, para que el código de un alumno no pueda leer la contraseña ni la clave de la aplicación."
      - "La web corrige con las mismas reglas que el validador del contenido: lo que pasa el validador, pasa en la web."
      - "Lo que este runner no hace es aislar. El código se ejecuta en el mismo contenedor que la web; por eso la demo está detrás de una contraseña."
  limits:
    - La demo está en Render, pero detrás de usuario y contraseña, solo para personas de confianza.
    - El progreso se guarda en el navegador; no hay cuentas.
    - Las fases 11 (APIs) y 12 (web) están sin escribir.
  next:
    - "Aislar el runner con un sandbox: cada ejecución en un contenedor efímero, sin red, sin acceso a los ficheros de la plataforma y con límites de CPU y memoria. Es lo que hace falta para abrir la demo al público sin contraseña. El plan gratuito de Render no permite lanzar contenedores, así que necesita un servicio de ejecución aparte u otro alojamiento."
en:
  summary: "A Java learning path with automatic grading: the learner writes code in the browser and a Laravel runner compiles it and tests it against visible and hidden cases."
  highlights:
    - value: "1,009"
      label: "auto-graded exercises, each one validated"
      ref: 1
    - value: "66"
      label: "platform tests that really compile and run Java"
      ref: 2
  tagline: A website for learning Java step by step, in 10 phases. The learner writes in an in-browser editor; a Laravel runner compiles the code, runs it against each test case and shows the expected output next to the actual one.
  achievements:
    - text: "1,009 exercises of six kinds (predict, fix, complete, reorder, modify and write), spread over 10 phases. A Python validator compiles and runs every exercise's solution against all its cases: 1,009 correct and 0 with errors. GitHub Actions CI repeats that validation on every content change. I wrote the statements with Claude, in batches, and each one passes that validator."
      source: "measured with contenido/validar.py, locally and in CI (1,009 correct, 0 with errors); ejercicio.yaml files counted with git ls-files"
    - text: "66 platform tests with PHPUnit. The runner, JUnit and JDBC tests mock nothing: they compile and run Java with the JDK, as in production."
      source: "measured: 66 pass and 0 fail (without the slow group, which grades all 1,009 solutions through the website)"
    - text: "Three-stage Docker image (front end with Node, dependencies with Composer and a final stage with PHP 8.4 and JDK 25). It checks the SHA-1 sums of the JUnit and SQLite jars and runs learners' code as an unprivileged user. It is deployed on Render."
      source: "checked in the Dockerfile; the deployed site responds, behind a password"
  decision:
    title: Compile once, run each case separately
    body:
      - "Grading an exercise means compiling the learner's code and running it against each test case. With java Main.java, Java recompiles on every run. The runner compiles once with javac and runs each case with java -cp, in its own working folder. On my machine, each case goes from about 0.45 s to about 0.09 s."
      - "Every process has limits: 20 s to compile, 5 s per case, 256 MB of memory and 20,000 characters of output. Output is read as it arrives and cut off if it grows, so an infinite loop that prints cannot fill the memory. Java only gets the environment variables it needs, so a learner's code cannot read the password or the application key."
      - "The website grades with the same rules as the content validator: whatever passes the validator passes on the website."
      - "What this runner does not do is isolate. The code runs in the same container as the website; that is why the demo is behind a password."
  limits:
    - The demo is on Render, but behind a username and password, for trusted people only.
    - Progress is stored in the browser; there are no accounts.
    - Phases 11 (APIs) and 12 (web) are not written yet.
  next:
    - "Isolate the runner in a sandbox: each run in a short-lived container, with no network, no access to the platform's files and with CPU and memory limits. That is what it takes to open the demo to the public without a password. Render's free plan cannot launch containers, so it needs a separate execution service or another host."
---
