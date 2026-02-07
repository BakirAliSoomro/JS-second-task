// task (1)

for(let num = 0; num <= 10; num++){
    if (num%2===0)
       console.log("even number",num);
}

// task (2)

let table = prompt("enter the table number");
for (multi=1; multi <= 10; multi++){
    console.log(`${table} * ${multi} = ${table * multi}`);
}

// task (3)

let a = Number(prompt("enter the starting number(a):"));
let b = Number(prompt("enter the second number(b):"));
let sum = 0;
if (a <= b){
    for(let i = a; i<=b; i++){
        sum = sum + i;
    }
}else{
    for(let i = b; i<=a; i++){
        sum = sum + i;
    }
}
console.log(`the sum of numbers from ${a} to ${b} is ${sum}`);

// task (4)

for (let sign = 10; sign >=1; sign--){
    console.log(sign);
    
}

// task (5)

let n = Number(prompt("enter the number"));
square = n * n;
console.log(`the square of ${n} is ${square}`);

// task (6)

let print = Number(prompt("enter the start number"));
let print1 = Number(prompt("enter the end number"));
let evencount = 0;
let oddcount = 0;
for(let i = print; i <=print1; i++){
    if (i%2===0){
        evencount++;
    }else{
        oddcount++;
    }
}
console.log(`even number count = ${evencount}`);
console.log(`odd number count = ${oddcount}`);

// task (7)

let num = Number(prompt("enter the factorial number"));
let factorial = 1;
for (let i = 1; i <=num; i++){

    factorial*=i;
}
console.log(`the factorial of ${n} is ${factorial}`);

// task(8)

for (let a = 1; a <=5;  a++){ // outer loop lines 
    let star = "";//hur line ke liye empty string
    for(let b = 1; b <= a; b++){//inner loop star ke liye
        star += "*";
    }
    console.log(star);
}

// task(9)

let start = Number(prompt("enter the start number"));
let end  = Number(prompt("enter the last number"));
for (let n =start; n <= end; n++){
    if (n < 2) continue;
    let isprime = true;
    for(let i = 2; i <= Math.sqrt(n); i++){
        if (n % i===0){
            isprime = false;
            break;
        }
        
    }
    if (isprime){
        console.log(n);
    }
}

// task(10)

let initializing = Number(prompt("enter the first number"));
let ending = Number(prompt("enter the last number"));
for (let n = initializing; n <= ending; n++){
    if(n%2!==0){
        console.log(n);
        
    }
}