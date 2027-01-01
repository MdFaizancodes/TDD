import { RuleTester } from "eslint";

export function caesarCipher(str,numberOfShift)
{
   if(typeof str.trim() =='string')
   {
    let newStr="";
   
    for (let index = 0; index < str.length; index++) {
     
      if(str.charCodeAt(index) >64 && str.charCodeAt(index) <91 )
      {      
        newStr+=String.fromCharCode(((str.charCodeAt(index)-65+numberOfShift)%26+26)%26+65)
      }
      else if(str.charCodeAt(index) >96 && str.charCodeAt(index) <123 )
      {
       
              
        newStr+=String.fromCharCode(((str.charCodeAt(index)-97+numberOfShift)%26+26)%26+97)

      }
      else{
        newStr +=str[index] ;
      }
      
      
    }
      return newStr;

   }

   
}  
