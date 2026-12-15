import { reverseString, palindromeCheck } from "./AllLogicsString"

let palString:string="madam"

let revValue:string=reverseString(palString)

if(palString.includes(revValue))
{
console.log("Given value  "+palString+" is palindrome")
}
else{
    console.log("Given value "+palString+" is not a palindrome")
}


palindromeCheck("hello")