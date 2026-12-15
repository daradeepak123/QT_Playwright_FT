import { palindromeCheck } from "./AllLogicsString"



let sentance:string="mom and dad are going to meet madam"


let words:string[]=sentance.split(" ")
let count:number=0
for(let i=0;i<words.length;i++)
{
    if(palindromeCheck(words[i])){count++}
}
console.log("we have "+count+ " number of palindromes in the sentance")