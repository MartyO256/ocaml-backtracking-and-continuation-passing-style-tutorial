// Shared colours and fonts for every scene.
//
// OCaml orange is the only accent. Success and failure are saturated so they
// read at a glance against the dark background.

export const colors = {
  // Matches the project background in project.meta.
  background: "#030303",
  // Fill for shapes that must hide what is behind them (stack frames, nodes).
  surface: "#141518",

  text: "#e6e4e0",
  muted: "#8b9099",
  line: "#3b3f46",

  accent: "#ec6813",
  success: "#2fdc6a",
  failure: "#ff4053",
};

export const fonts = {
  // Prose: titles, headings, sentences.
  sans: "Roboto",
  // Code and values that come from code (constructors, calls, URLs).
  mono: "monospace",
};
