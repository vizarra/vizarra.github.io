---
order: 3
title:
  es: CV Tailor Bot
  en: CV Tailor Bot
repoName: cv-tailor-bot
stack: [Node.js, Express, React, Ollama, Puppeteer, node:test]
private: true
diagram: cv-tailor-bot
cover: ../../assets/cv-tailor-bot/escaparate.png
coverAlt:
  es: Formulario de la app con una oferta pegada y, al lado, el CV en PDF que genera (datos inventados)
  en: The app form with a pasted job offer and, next to it, the PDF CV it produces (made-up data)
gallery:
  - src: ../../assets/cv-tailor-bot/1-formulario.png
    alt:
      es: Formulario con la oferta pegada, el CV subido y el idioma de salida (datos inventados)
      en: Form with the pasted job offer, the uploaded CV and the output language (fictitious data)
  - src: ../../assets/cv-tailor-bot/2-progreso.png
    alt:
      es: Progreso en directo; el paso de estructuración con IA está en curso
      en: Live progress; the AI structuring step is running
  - src: ../../assets/cv-tailor-bot/3-resultado.png
    alt:
      es: Proceso completado con todos los pasos marcados y el botón de descarga
      en: Process completed with every step checked and the download button
  - src: ../../assets/cv-tailor-bot/4-cv-adaptado.png
    alt:
      es: CV en PDF adaptado a la oferta (datos inventados)
      en: PDF CV tailored to the job offer (fictitious data)
es:
  summary: "Adapta un CV en PDF a una oferta concreta con un LLM que corre en tu equipo y genera un PDF legible por los ATS."
  highlights:
    - value: "56 s"
      label: "del PDF original al CV adaptado, todo en local"
      ref: 1
    - value: "0 €"
      label: "en APIs: el LLM corre en local con Ollama"
      ref: 3
  tagline: App web local que adapta un CV en PDF a una oferta concreta con un LLM que corre en tu equipo (Ollama) y genera un PDF legible por los ATS.
  achievements:
    - text: Prueba completa, del PDF de entrada al PDF adaptado, en 56 s con qwen3:8b en una RTX 4060 Ti de 8 GB.
      source: medido
    - text: 28 tests (node:test y supertest), con el LLM simulado y PDF reales generados con Chrome.
      source: medido
    - text: "Sin APIs de pago: el único modelo es el de Ollama, en el propio equipo. El backend no usa SDK ni claves de servicios externos."
      source: comprobado en el código y las dependencias
  decision:
    title: Un LLM local en lugar de una API
    body:
      - Un CV está lleno de datos personales, así que todo corre en el equipo del usuario. El backend solo escucha en 127.0.0.1, el modelo corre en Ollama y Chrome genera el PDF sin acceso a la red. No hay cuentas ni analítica, y el CV no se guarda.
      - El precio es la calidad. Un modelo de 8B se equivoca de forma creíble. En la prueba copió el sector de la oferta a la experiencia de la candidata, y eso que el prompt lo prohíbe. En vez de esconderlo, está documentado con el ejemplo, y la siguiente versión añade una comprobación de cada frase contra el CV original.
      - La misma prueba destapó que Ollama usa 4096 tokens de contexto por defecto y recortaba la entrada sin avisar. Ahora se fija en 8192.
  limits:
    - Revisa siempre el PDF frase a frase antes de enviarlo.
    - Solo funciona en local; no hay demo pública.
en:
  summary: "Tailors a PDF CV to a specific job offer with an LLM running on your machine and produces an ATS-readable PDF."
  highlights:
    - value: "56 s"
      label: "from the original PDF to the tailored CV, all local"
      ref: 1
    - value: "0 €"
      label: "on APIs: the LLM runs locally with Ollama"
      ref: 3
  tagline: Local web app that tailors a PDF CV to a specific job offer with an LLM running on your machine (Ollama) and produces an ATS-friendly PDF.
  achievements:
    - text: Full run, from input PDF to tailored PDF, in 56 s with qwen3:8b on an 8 GB RTX 4060 Ti.
      source: measured
    - text: 28 tests (node:test and supertest), with the LLM mocked and real PDFs rendered by Chrome.
      source: measured
    - text: "No paid APIs: the only model is Ollama's, on the machine itself. The backend uses no SDK or keys for external services."
      source: checked in the code and dependencies
  decision:
    title: A local LLM instead of an API
    body:
      - A CV is full of personal data, so everything runs on the user's machine. The backend only listens on 127.0.0.1, the model runs in Ollama and Chrome renders the PDF without network access. There are no accounts or analytics, and the CV is not stored.
      - The cost is quality. An 8B model makes believable mistakes. In the test it copied the offer's industry into the candidate's experience, even though the prompt forbids it. Instead of hiding that, it is documented with the example, and the next version adds a check of every sentence against the original CV.
      - The same test showed that Ollama defaults to a 4096-token context and was silently cutting the input. It is now set to 8192.
  limits:
    - Always review the PDF sentence by sentence before sending it.
    - Local only; there is no public demo.
---
