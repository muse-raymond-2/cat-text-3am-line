const fs = require("node:fs");

// 3 A.M. dispatch, delivered with total confidence.
const entry =
  "the red dot was on the wall again, so I have hidden your keys under the fridge for safekeeping. sleep well.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
console.log(entry);
