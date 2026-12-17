---
order: 2
title:
  es: Predictor de Worlds (League of Legends)
  en: Worlds predictor (League of Legends)
repoName: lol-worlds-predictor
stack: [Python, DuckDB, pandas, scikit-learn, pytest, GitHub Actions]
repo: https://github.com/vizarra/lol-worlds-predictor
cover: ../../assets/lol-worlds-predictor/escaparate.png
coverEn: ../../assets/lol-worlds-predictor/escaparate.en.png
coverAlt:
  es: "Comparación de modelos en torneos internacionales 2023–2025. Log loss: Bradley–Terry 0,625, región más fuerte 0,661, Elo 0,702, moneda 0,693. Acierto por partida y por serie: Bradley–Terry 65,4 % y 72,1 %, región más fuerte 63,9 % y 69,9 %, Elo 55,6 % y 58,9 %."
  en: "Model comparison on 2023–2025 international events. Log loss: Bradley–Terry 0.625, strongest region 0.661, Elo 0.702, coin flip 0.693. Accuracy per game and per series: Bradley–Terry 65.4 % and 72.1 %, strongest region 63.9 % and 69.9 %, Elo 55.6 % and 58.9 %."
gallery:
  - src: ../../assets/lol-worlds-predictor/comparacion.png
    srcEn: ../../assets/lol-worlds-predictor/comparacion.en.png
    alt:
      es: "Comparación de modelos: log loss y acierto por partida y por serie (532 partidas, 219 series)"
      en: "Model comparison: log loss and accuracy per game and per series (532 games, 219 series)"
es:
  summary: "Predice series internacionales de League of Legends con un modelo Bradley–Terry que estima la fuerza de cada liga."
  highlights:
    - value: "72,1 %"
      label: "acierto por serie, frente al 69,9 % de «gana la región más fuerte» (219 series)"
      ref: 2
    - value: "65,4 %"
      label: "acierto por partida en internacionales 2023–2025 (532 partidas)"
      ref: 1
  tagline: Predice partidas y series internacionales de League of Legends y elige los picks del Pick'Em de Worlds, con un modelo Bradley–Terry que estima la fuerza de cada liga.
  achievements:
    - text: "Acierta el 65,4 % de las partidas internacionales de 2023–2025, frente al 63,9 % de la regla «gana la región más fuerte» y el 55,6 % de Elo (532 partidas)."
      source: medido, backtest walk-forward sin fuga de información
    - text: "Por series: 72,1 % frente a 69,9 % (región más fuerte) y 58,9 % (Elo), en 219 series. Log loss 0,625, frente a 0,661, 0,702 y 0,693 de tirar una moneda."
      source: medido, mismo backtest
    - text: 297 tests en CI sin datos (311 con los datos locales) y ruff limpio.
      source: medido
  decision:
    title: Compararse con la regla que usaría un aficionado
    body:
      - "Ganar a Elo no basta: casi cualquiera acierta bastante diciendo que gana el equipo de la región más fuerte. Por eso la referencia principal es esa regla, calculada sin mirar el futuro (porcentaje de victorias de cada liga en los tres años anteriores)."
      - El modelo la supera, pero por poco en acierto (1,5 puntos por partida). Donde más se nota es en la calidad de las probabilidades (log loss 0,625 frente a 0,661), que es lo que importa para simular el torneo y elegir los picks.
  limits:
    - "Demasiado seguro por encima del 80 %: cuando predice un 92 %, acierta un 83 % (18 partidas)."
    - El análisis de Worlds 2026 (predicciones frente a resultados) está pendiente de los datos.
    - Datos de Oracle's Elixir, que no se redistribuyen.
en:
  summary: "Predicts international League of Legends series with a Bradley–Terry model that estimates the strength of each league."
  highlights:
    - value: "72.1 %"
      label: "series accuracy, against 69.9 % for “the strongest region wins” (219 series)"
      ref: 2
    - value: "65.4 %"
      label: "game accuracy on 2023–2025 international events (532 games)"
      ref: 1
  tagline: Predicts international League of Legends games and series and picks the Worlds Pick'Em, with a Bradley–Terry model that estimates each league's strength.
  achievements:
    - text: "Gets 65.4 % of 2023–2025 international games right, against 63.9 % for the “strongest region wins” rule and 55.6 % for Elo (532 games)."
      source: measured, walk-forward backtest without leakage
    - text: "Per series: 72.1 % against 69.9 % (strongest region) and 58.9 % (Elo), over 219 series. Log loss 0.625, against 0.661, 0.702 and 0.693 for a coin flip."
      source: measured, same backtest
    - text: 297 tests in CI without data (311 with local data) and clean ruff.
      source: measured
  decision:
    title: Measuring against the rule a fan would use
    body:
      - "Beating Elo is not enough: almost anyone does well by saying the team from the strongest region wins. So the main baseline is that rule, computed without looking ahead (each league's win rate over the previous three years)."
      - The model beats it, but only narrowly on accuracy (1.5 points per game). The difference shows most in the quality of the probabilities (log loss 0.625 against 0.661), which is what matters for simulating the tournament and choosing picks.
  limits:
    - "Overconfident above 80 %: when it predicts 92 %, it is right 83 % of the time (18 games)."
    - The Worlds 2026 review (predictions against results) is waiting for the data.
    - Data from Oracle's Elixir, which is not redistributed.
---
