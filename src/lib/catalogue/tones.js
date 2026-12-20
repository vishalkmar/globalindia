/** Soft background + deep accent per category, matched to the product photos' backdrops. */
const TONES = [
  { "--tint": "#e2efea", "--deep": "#0f4f4b" },
  { "--tint": "#f6ebdc", "--deep": "#85470f" },
  { "--tint": "#e3eaf5", "--deep": "#1f4b7a" },
  { "--tint": "#ece6f4", "--deep": "#553a80" },
];
const KNOWN = [/surfactant/i, /oleo/i, /mineral|petroleum/i];

/** CSS variables for a category; new categories get a stable tone from their name. */
export function toneFor(name = "") {
  const known = KNOWN.findIndex((re) => re.test(name));
  if (known >= 0) return TONES[known];
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length];
}
