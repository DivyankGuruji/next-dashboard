const { twoSum } = require("../utils/twoSum");

test("finds two numbers that add to target", () => {
  expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
});

test("works with different positions", () => {
  expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
});

test("returns empty array when no solution exists", () => {
  expect(twoSum([1, 2, 3], 10)).toEqual([]);
});
