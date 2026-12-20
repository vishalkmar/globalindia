/** Copy changes that came with the third category; used once on the seed files and by add-mineral-oils.js. */
export const COPY = [
  ["Surfactants and oleochemicals", "Surfactants, oleochemicals and mineral oils"],
  ["surfactants and oleochemicals", "surfactants, oleochemicals and mineral oils"],
  ["two groups of materials: surfactants (SLES 70%, LABSA and transparent soap base) and oleochemicals (refined and crude glycerine, stearic acid, lauric acid, soap noodles and CAPB)", "three groups of materials: surfactants (SLES 70%, LABSA and transparent soap base), oleochemicals (refined and crude glycerine, stearic acid, lauric acid, soap noodles and CAPB) and mineral oils (light and heavy liquid paraffin, N70, N150 and white petroleum jelly)"],
  ["soap noodles and soap base", "soap noodles, soap base, liquid paraffin and petroleum jelly"],
  ["glycerine, fatty acids and soap noodles", "glycerine, fatty acids, soap noodles and mineral oils"],
  ["Refined glycerine, CAPB, SLES, stearic acid and lauric acid.", "Light liquid paraffin, petroleum jelly, glycerine, CAPB, SLES and stearic acid."],
  ["Refined glycerine in IP, BP and USP grade.", "Refined glycerine (IP, BP, USP) and liquid paraffin (IP, BP)."],
  ["buy their glycerine, fatty acids and surfactants from us", "buy their liquid paraffin, glycerine, fatty acids and surfactants from us"],
  ["buy pharmacopoeia grade glycerine from us", "buy pharmacopoeia grade glycerine and liquid paraffin from us"],
];
export const applyCopy = (text) => COPY.reduce((t, [a, b]) => t.split(a).join(b), text);
