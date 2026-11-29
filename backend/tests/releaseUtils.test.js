const test = require("node:test");
const assert = require("node:assert");
const { getReleaseStatus } = require("../src/utils/releaseUtils");

test("Status should be planned when no steps are completed", () => {
  assert.strictEqual(getReleaseStatus([]), "planned");
});

test("Status should be ongoing when some steps are completed", () => {
  assert.strictEqual(getReleaseStatus([0, 1]), "ongoing");
});

test("Status should be done when all steps are completed", () => {
  assert.strictEqual(
    getReleaseStatus([0, 1, 2, 3, 4, 5, 6, 7, 8]),
    "done"
  );
});