import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#12261e", "#ecfdf5"],
  ["#12261e", "#ffffff"],
  ["#35594c", "#ecfdf5"],
  ["#35594c", "#ffffff"],
  ["#065f46", "#ecfdf5"],
  ["#065f46", "#ffffff"],
  ["#ffffff", "#065f46"],
  ["#eef7f2", "#071a12"],
  ["#eef7f2", "#102b20"],
  ["#b9e8d2", "#071a12"],
  ["#b9e8d2", "#102b20"],
  ["#6ee7b7", "#071a12"],
  ["#6ee7b7", "#102b20"],
  ["#071a12", "#6ee7b7"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("cartrescue-agent theme contrast tests passed");
