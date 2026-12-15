

let iniNumbers:number[]=[]
let even:number[]=[]
let odd:number[]=[] 


for(let i=1;i<=100;i++)
{
iniNumbers.push(i)
}


for(let i=0;i<iniNumbers.length;i++)
{
	if(iniNumbers[i]%2==0)
	{
	even.push(iniNumbers[i])	
	}
	else
	{
	odd.push(iniNumbers[i])
	}
}

for(let a of even)
{
console.log(a)
}

for(let a of odd)
{
console.log(a)
}