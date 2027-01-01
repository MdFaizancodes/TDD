import { RuleTester } from "eslint";

export function reverseString(str)
{
  
  if (typeof str !== "string")
  {
    return "not a string";
  }
    let userStr=str.trim();
  if(userStr==="")
  {
    
     return "";
  }

  
  return userStr.split("").reverse().join("");
}
