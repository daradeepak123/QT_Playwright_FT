import { MathOperator,comparatorOperator,logicalOperator } from "./AllLogics";

let o:comparatorOperator=new comparatorOperator()
let flag:boolean=o.lessThan(20,30)
console.log(flag)

let lOp:logicalOperator=new logicalOperator()
console.log(lOp.andOperator(true,false))