import {analyzeArray} from "./analyzeArray.js"

test("return object",()=>{
  expect(analyzeArray([1,8,3,4,2,6])).toEqual({  average: 4,  min: 1,  max: 8,  length: 6})
})

test("return correct object for a normal array", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6
  });
});

test("works with negative numbers", () => {
  expect(analyzeArray([-5, -2, -10, -1])).toEqual({
    average: -4.5,
    min: -10,
    max: -1,
    length: 4
  });
});

test("works with decimal numbers", () => {
  expect(analyzeArray([1.5, 2.5, 3.5, 4.5])).toEqual({
    average: 3,
    min: 1.5,
    max: 4.5,
    length: 4
  });
});