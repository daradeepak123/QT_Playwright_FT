




class ABC{

    static num:number=500
    numm:number=1000
    hello()
    {
        console.log("This is Hello method")
    }

    static hi()
    {
        console.log("This is hi method")
    }
}
let aa1:number=100

let obj:ABC=new ABC()  // process for creating object 
obj.numm=300
console.log(obj.numm)
obj.hello()

console.log(ABC.num)

ABC.hi()
