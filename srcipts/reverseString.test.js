import {reverseString} from './reverseString.js';



test("reverse string",()=>{
  expect(reverseString("hello")).toBe("olleh");
})


test("reverses a single character",()=>{
  expect(reverseString("a")).toBe("a")
})

test("handles an empty string",()=>{
  expect(reverseString("")).toBe("")
})

test('12345 becomes "not a string"', () => {
  expect(reverseString(12345)).toBe('not a string');
});