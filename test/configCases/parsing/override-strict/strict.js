import "./non-strict"
import fs from "fs";

it("should not have iife for entry module when modules strict is different", () => {
  const code = fs.readFileSync(__filename, 'utf-8');
  // a pattern that never matches its own text, which this bundle holds too
  expect(code).not.toMatch(/This entry needs to be wrapped in an IIFE because it needs to be in strict[ ]mode\./);
});
