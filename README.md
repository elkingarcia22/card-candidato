# Card candidato — Panel de candidatos (HRBP)

Réplica de la pantalla de candidatos de una vacante en la consola de reclutamiento
UBITS, calibrada contra la captura de referencia.

## Ejecutar

```bash
npm install
npm run dev
```

Abre http://localhost:5180 (viewport de referencia: 1684 × 1320).

## Estructura

```
src/
├── components/
│   ├── sidebar/        # Rail de navegación + logo y glifos propios
│   ├── vacancy/        # Cabecera de vacante, estado, acciones y créditos
│   ├── candidates/     # Tabs, buscador, filtro y columnas de etapas
│   └── ui/LineIcons    # Glifos de trazo (flecha, lupa, chevron, reloj…)
├── data/vacancy.ts     # Datos de la pantalla
└── styles/
    ├── tokens.css      # Tokens de color, radio, sombra y layout
    └── global.css      # Reset, shell y tarjeta principal
```

## Notas de calibración

- Tipografía: Inter (fuente de marca UBITS), cargada desde Google Fonts.
- Medidas tomadas de la captura: rail 115 px, gutter 62 px, tarjeta 1445 px,
  panel gris 1381 × 681 px, columnas de etapa 401 px con gap de 28 px.
- Los glifos del rail y las acciones destructivas usan Font Awesome Solid;
  el cromo de interfaz (flecha, lupa, chevrons, reloj, sliders) usa SVG de
  trazo ligero para igualar el peso visual de la referencia.
