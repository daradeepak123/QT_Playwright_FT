


class ABC1{
    public a:number=10
    protected b:string="Hello"
    private c:boolean=false

    public hello()
    {
        console.log(this.a)
    }

}

class ABC2 extends ABC1{

    hello()
    {
        console.log("This is overriding")
    }

    hi()
    {
        let obj:ABC1=new ABC1()
        console.log(this.a)
        console.log(this.b)
        // console.log(obj.c)
        obj.hello()
    }
}

let obj11:ABC1=new ABC1()
    console.log(obj11.a)
