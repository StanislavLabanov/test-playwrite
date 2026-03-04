import { describe, expect, test } from "@jest/globals";
import { sumUtil } from "./utils";

describe("sum module", () => {
  test("adds 1 + 2 to equal 3", () => {
    expect(sumUtil(1, 2)).toBe(3);
  });
});
