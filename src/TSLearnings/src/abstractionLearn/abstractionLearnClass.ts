

interface country{
     currency():void
     locations():void
     eatingHabiths():void
}


class India implements country{
    currency():void{console.log("INR")}
     locations():void{"Ram temple tajmaham "}
     eatingHabiths():void{console.log("Non veg and veg")}
}



abstract class  Car{
    abcc:number=500

    public abstract fourWheels():void 
    public abstract fourDoors():void

    public seatBelt()
    {
        console.log("Good seatbelt")
    }


}

class Maruthi extends Car{
    public fourWheels(): void {

        console.log("Poor quality")
        
    }
    public fourDoors(): void {
         console.log("Poor quality")
    }
}

class BMW extends Car{
    public fourWheels(): void {

        console.log("High quality")
        
    }
    public fourDoors(): void {
         console.log("High quality")
    }
}


let objCar:Car=new Maruthi()

objCar.fourDoors()

objCar=new BMW()
objCar.fourDoors()

objCar.seatBelt()