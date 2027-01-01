import { RuleTester } from "eslint";

export function firstCharacterUpper(str)

{
  if (typeof str !== "string") {
    return "not a string";
  }
  let userStr=str.trim();
  
  if(userStr==="")
  {
     return "";
  }
  
  return userStr[0].toUpperCase()+userStr.slice(1);
} 
