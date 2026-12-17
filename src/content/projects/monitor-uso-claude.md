---
order: 1
title:
  es: Monitor de uso de Claude Code
  en: Claude Code usage monitor
repoName: monitor-uso-claude
stack: [Rust, Tauri 2, TypeScript, Vite, GitHub Actions]
repo: https://github.com/vizarra/monitor-uso-claude
release: { label: v0.2.0, url: https://github.com/vizarra/monitor-uso-claude/releases/tag/v0.2.0 }
cover: ../../assets/monitor-uso-claude/escaparate.png
coverAlt:
  es: Estimación de la ventana de la app, con el 64 % del presupuesto en 5 horas, y el mini-widget con el mismo porcentaje (datos ficticios)
  en: The app window's estimate, at 64 % of the budget over 5 hours, and the mini widget with the same percentage (fictitious data)
gallery:
  - src: ../../assets/monitor-uso-claude/ventana.png
    alt:
      es: Ventana de detalle con tokens y porcentaje del presupuesto (datos ficticios)
      en: Detail window with tokens and percentage of the budget (fictitious data)
  - src: ../../assets/monitor-uso-claude/ajustes.png
    alt:
      es: Ajustes con el presupuesto de referencia y su sugerencia (datos ficticios)
      en: Settings with the reference budget and its suggestion (fictitious data)
  - src: ../../assets/monitor-uso-claude/widget.png
    alt:
      es: Mini-widget con el anillo al 64 % del presupuesto (datos ficticios)
      en: Mini widget with the ring at 64 % of the budget (fictitious data)
es:
  summary: "App de escritorio que estima tu uso de Claude Code a partir de sus registros locales, como porcentaje de un presupuesto que fijas tú."
  highlights:
    - value: "3"
      label: "sistemas con instalador generado en CI: Windows, macOS y Linux"
      ref: 3
    - value: "0"
      label: "conexiones de red sin Admin key: la estimación sale solo de los registros del propio equipo"
      ref: 2
  tagline: App de bandeja para Windows, macOS y Linux que estima cuánto llevas usado de Claude Code a partir de sus registros locales, como porcentaje de un presupuesto que fijas tú.
  achievements:
    - text: 82 tests en verde, con clippy, rustfmt, tsc y el build limpios.
      source: medido en la v0.2.0
    - text: "Ninguna conexión de red sin Admin key: 0 conexiones TCP en 80 s. La estimación sale solo de los registros locales."
      source: medido, muestreo cada 5 s
    - text: Instaladores para Windows, macOS y Linux generados en CI, con actualizaciones automáticas firmadas.
      source: release v0.2.0
  decision:
    title: De leer el token de Claude Code a leer solo los registros locales
    body:
      - Las versiones 0.1.x reutilizaban el token de inicio de sesión de Claude Code para consultar los límites del plan, un método de acceso que no se admite. Funcionaba, pero no era aceptable.
      - En la v0.2.0 la app dejó de leer esas credenciales. Ahora suma los tokens de los registros que Claude Code guarda en el equipo y los muestra como porcentaje de un presupuesto que fija el usuario (con una sugerencia basada en su historial), sin presentarlo como el límite oficial. Las 0.1.x se retiraron de las releases.
  limits:
    - Solo ve Claude Code en este equipo; no es el límite oficial del plan.
    - Los instaladores no están firmados (solo las actualizaciones). macOS y Linux, experimentales.
    - Proyecto personal y no oficial, sin relación con Anthropic.
en:
  summary: "Desktop app that estimates your Claude Code usage from its local logs, as a percentage of a budget you set."
  highlights:
    - value: "3"
      label: "operating systems with CI-built installers: Windows, macOS and Linux"
      ref: 3
    - value: "0"
      label: "network connections without an Admin key: the estimate comes only from the local logs"
      ref: 2
  tagline: Tray app for Windows, macOS and Linux that estimates your Claude Code usage from its local logs, as a percentage of a budget you set.
  achievements:
    - text: 82 tests passing, with clean clippy, rustfmt, tsc and build.
      source: measured on v0.2.0
    - text: "No network connections without an Admin key: 0 TCP connections in 80 s. The estimate comes only from local logs."
      source: measured, sampled every 5 s
    - text: Installers for Windows, macOS and Linux built in CI, with signed automatic updates.
      source: release v0.2.0
  decision:
    title: From reading Claude Code's token to reading only local logs
    body:
      - Versions 0.1.x reused Claude Code's login token to query the plan's limits, an unsupported access method. It worked, but it was not acceptable.
      - In v0.2.0 the app stopped reading those credentials. It now adds up the tokens in the logs Claude Code keeps on the machine and shows them as a percentage of a budget the user sets (with a suggestion based on their history), without presenting it as the official limit. The 0.1.x releases were retired.
  limits:
    - It only sees Claude Code on this machine; it is not the plan's official limit.
    - Installers are not signed (only updates are). macOS and Linux are experimental.
    - Personal, unofficial project, not affiliated with Anthropic.
---
