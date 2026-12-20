import { hexToBytes } from "ethereum-cryptography/utils";
import { deepStrictEqual } from "./assert.ts";

describe("utils", () => {
  it("hexToBytes accepts lowercase and uppercase 0x prefixes", () => {
    const expected = new Uint8Array([0x01, 0x02, 0xab, 0xcd]);
    deepStrictEqual(hexToBytes("0102abcd"), expected);
    deepStrictEqual(hexToBytes("0x0102abcd"), expected);
    deepStrictEqual(hexToBytes("0X0102abcd"), expected);
    deepStrictEqual(hexToBytes("0X0102ABCD"), expected);
  });
});
