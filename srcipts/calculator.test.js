import {calculate} from './calculator.js';


test("add two number",()=>{
  expect(calculate.add(5,2)).toBe(7)
})

test("subtract two number",()=>{
  expect(calculate.subtract(5,2)).toBe(3)
})

test("divide two number",()=>{
  expect(calculate.divide(5,2)).toBe(2.5)
})


test("multiply two number",()=>{
  expect(calculate.multiply(5,2)).toBe(10)
})

test("zero divided by zero returns NaN", () => {
    expect(calculate.divide(0, 0)).toBeNaN();
});
