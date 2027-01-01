import { RuleTester } from "eslint";

export function analyzeArray(arr)
{   
    const length=arr.length
    const total=arr.reduce((acc,cur)=>{return acc+cur} ,0)
    const average=total/length;

    const min=Math.min(...arr);

    const max=Math.max(...arr)
    console.log({average,min,max,length});
    
    return{average,length,max,min}

    
}