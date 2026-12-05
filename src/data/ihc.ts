export const ihcMarkers = [
  { id: "sma", name: "Smooth muscle actin", symbol: "SMA", application: "Smooth muscle differentiation and myoepithelial identification", pattern: "Cytoplasmic", width: 272, height: 432 },
  { id: "desmin", name: "Desmin", symbol: "Desmin", application: "Muscle differentiation and soft tissue tumours", pattern: "Cytoplasmic", width: 197, height: 298 },
  { id: "er", name: "Estrogen receptor", symbol: "ER", application: "Hormone receptor assessment in breast cancer", pattern: "Nuclear", width: 243, height: 389 },
  { id: "pr", name: "Progesterone receptor", symbol: "PR", application: "Hormone receptor assessment in breast cancer", pattern: "Nuclear", width: 747, height: 1100 },
  { id: "ck7", name: "Cytokeratin 7", symbol: "CK7", application: "Epithelial differentiation and carcinoma classification", pattern: "Cytoplasmic or membranous", width: 770, height: 1100 },
  { id: "ck20", name: "Cytokeratin 20", symbol: "CK20", application: "Gastrointestinal and urothelial carcinoma classification", pattern: "Cytoplasmic", width: 782, height: 1100 },
];

export const markerImage = (id: string) => `/assets/ihc/${id}.webp`;
