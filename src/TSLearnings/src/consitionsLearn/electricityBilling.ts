
let nameBiller: string = "Ram"
let lMonth: number = 10000
let cMonth: number = 10350
let units: number = cMonth - lMonth
let locality: string = "t"   // v or t or u
let bill: number = 0

if (locality == "v") {
    if (units >= 0 && units <= 200) {
        bill = units * 2
    }
    else if (units >= 201 && units <= 400) {
        bill = units * 4
    }
    else if (units >= 401 && units <= 600) {
        bill = units * 7
    } else if (units >= 601 && units <= 900) {
        bill = units * 10
    }
    else if (units >= 900) {
        bill = units * 15
    }
    else {
        console.log("Units consumption should be in positive only")
    }

}
else if (locality == "t") {
 if (units >= 0 && units <= 200) {
        bill = units * 6
    }
    else if (units >= 201 && units <= 400) {
        bill = units * 8
    }
    else if (units >= 401 && units <= 600) {
        bill = units * 10
    } else if (units >= 601 && units <= 900) {
        bill = units * 12
    }
    else if (units >= 900) {
        bill = units * 17
    }
    else {
        console.log("Units consumption should be in positive only")
    }
}
else if (locality == "u") {
 if (units >= 0 && units <= 200) {
        bill = units * 6
    }
    else if (units >= 201 && units <= 400) {
        bill = units * 8
    }
    else if (units >= 401 && units <= 600) {
        bill = units * 10
    } else if (units >= 601 && units <= 900) {
        bill = units * 15
    }
    else if (units >= 900) {
        bill = units * 20
    }
    else {
        console.log("Units consumption should be in positive only")
    }
}

else {
    console.log("enter proper location")
}

