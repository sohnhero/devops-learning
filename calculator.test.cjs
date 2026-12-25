const test = require("node:test");
const assert = require("node:assert/strict");

const {
    addition,
    multiplication
} = require("./calculator.cjs");

test("L'addition fonctionne", () => {
    assert.equal(addition(2, 3), 5);
});

test("La multiplication fonctionne", () => {
    assert.equal(multiplication(4, 3), 12);
});