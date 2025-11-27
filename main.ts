/**
 * @author Marko Skorupan
 * @version 1.0.0
 * @date 2025-11-27
 * @fileoverview Display ASCII from 36 to 40.
 */

const startAscii = parseInt(prompt("Enter ASCII start (32–126): ") || "0");
const endAscii = parseInt(prompt(`Enter ASCII end (${startAscii}–126): `) || "0");

for (let counter = startAscii; counter <= endAscii; counter++) {
  console.log(`${counter} = ${String.fromCharCode(counter)}`);
}
console.log("\nDone.");
