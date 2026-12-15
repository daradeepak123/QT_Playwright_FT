


function addd(a: number, b: number): number {
    return a + b
}


export class logicalOperator {

    public orOperator(a: boolean, b: boolean): boolean {

        let com1:boolean=a
        let com2:boolean=b
        let flag:boolean= a || b
        return flag
    }
      public andOperator(a: boolean, b: boolean): boolean {

        let com1:boolean=a
        let com2:boolean=b
        let flag:boolean= a && b
        return flag
    }
      public notOperator(a: boolean): boolean {

        let flag:boolean=!a
        return flag
    }


}





export class MathOperator {

    public add(a: number, b: number): number {
        let num1: number = a
        let num2: number = b
        return num1 + num2
    }

    public sub(a: number, b: number): number {
        let num1: number = a
        let num2: number = b
        return num1 - num2
    }

    public mul(a: number, b: number): number {
        let num1: number = a
        let num2: number = b
        return num1 * num2
    }

    public div(a: number, b: number): number {
        let num1: number = a
        let num2: number = b
        return num1 / num2
    }

    public mod(a: number, b: number): number {
        let num1: number = a
        let num2: number = b
        return num1 % num2
    }
}


export class comparatorOperator {
    public lessThan(a: number, b: number): boolean {
        let num1: number = a
        let num2: number = b
        return num1 < num2
    }

    public greaterThan(a: number, b: number): boolean {
        let num1: number = a
        let num2: number = b
        return num1 > num2
    }
}



// i wanted to compare 20 and 30 with less than operator



