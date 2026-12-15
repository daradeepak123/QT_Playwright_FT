

class ABCDE{
    public abc:number=100
    protected qwe:number=500
    private asd:number=1000

    public setter(a:number)
    {
        console.log(this.abc)
        console.log(this.qwe)
        console.log(this.asd=a)
    }
    public getter():number
    {
        return this.asd
    }

}

