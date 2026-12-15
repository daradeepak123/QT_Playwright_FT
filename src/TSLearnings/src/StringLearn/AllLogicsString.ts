

export function reverseString(str: string): string {
    let reverse: string = ""
    for (let i = 0; i < str.length; i++) {
        reverse = str.charAt(i) + reverse   //    o+lleh =olleh
    }
    return reverse
}

export function palindromeCheck(str:string):boolean
{
    if(str.includes(reverseString(str)))
    {
        console.log("Given word -> "+str+" <-is palindrome")
        return true
    }
    else
    {
        console.log("Given word -> "+str+" <-is not palindrome")
        return false
    }
}