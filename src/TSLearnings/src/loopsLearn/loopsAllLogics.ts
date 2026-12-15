

export function tablesPrint(num: number) {
    let tableNumber: number = num
    for (let i = 1; i <= 10; i++) {
        console.log(tableNumber + "*" + i + "=" + i * tableNumber)
    }
}

export function primeCheck(num: number) {

    let primeCheck: number = num =100
    let flag: boolean = true
    for (let i = 2; i < primeCheck; i++) {

        if (primeCheck % i == 0) {
            flag = false
            break
        }
    }

    if (flag) {
        console.log("Given number " + num + " is prime")
    }
    else {
        console.log("Given number " + num + " is not a prime")
    }

}