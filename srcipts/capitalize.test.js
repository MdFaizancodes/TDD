import {firstCharacterUpper} from './capitalize.js';


test("capitalizes the first character of a lowercase string" , ()=>{
  expect(firstCharacterUpper("faizan")).toBe("Faizan");
})

test("removes trailing whitespace and capitalizes first character" , ()=>{
  expect(firstCharacterUpper("atik ")).toBe("Atik");
})

test("returns an empty string for empty input",()=>{
  expect(firstCharacterUpper("")).toBe("")
})
test('12345 becomes "not a string"', () => {
  expect(firstCharacterUpper(12345)).toBe('not a string');
});

test("handles only whitespace", () => {
    expect(firstCharacterUpper("   ")).toBe("");
});