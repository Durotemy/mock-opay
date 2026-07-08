const fs = require("fs");
const JavaScriptObfuscator = require("javascript-obfuscator");

const bundle =
  "android/app/build/generated/assets/createBundleReleaseJsAndAssets/index.android.bundle";

if (!fs.existsSync(bundle)) {
  console.error("Bundle not found:", bundle);
  process.exit(1);
}

let code = fs.readFileSync(bundle, "utf8");

// Remove UTF-8 BOM if present
code = code.replace(/^\uFEFF/, "");

const obfuscated = JavaScriptObfuscator.obfuscate(code, {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  stringArray: true,
  stringArrayEncoding: ["base64"],
  stringArrayThreshold: 0.75,
  selfDefending: true,
  simplify: true,
  renameGlobals: false,
  deadCodeInjection: false,
});

fs.writeFileSync(bundle, obfuscated.getObfuscatedCode());

console.log("✅ Release bundle obfuscated");
