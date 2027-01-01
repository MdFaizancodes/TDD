import {caesarCipher} from './caesarCipher.js';


test("shifting xyz to abc",()=>{
  expect(caesarCipher('abc',-1)).toBe("zab")
})

test('"aaabbbccc" becomes "bbbcccddd"', () => {
  expect(caesarCipher('aaabbbccc',1)).toBe('bbbcccddd');
});

test('"aAabBbzZz" becomes "bBbcCcaAa"', () => {
  expect(caesarCipher('aAabBbzZz',1)).toBe('bBbcCcaAa');
});

test('"a1ab#bc c" becomes "b1bc#cd d"', () => {
  expect(caesarCipher('a1ab#bc c',1)).toBe('b1bc#cd d');
});

test('"HeLLo" becomes "KhOOr"',()=>{
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
})

test('"Hello, World!" becomes "Khoor, Zruog!"',()=>{
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
})
