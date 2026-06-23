console.log("Hello Day 06 from JS");

// data types :

let a = 123123123;

let b = 12312.123123;

let c = '@' 

let d = "javascript";

let e = false;

let f = [1, 2, 3];

let g = null;

// let h = console.log("a = ", typeof a);
// console.log("b = ", typeof b);
// console.log("c = ", typeof c);
// console.log("d = ", typeof d);
// console.log("e = ", typeof e);
// console.log("f = ", typeof f);
// console.log("g = ", typeof g);
// console.log("h = ", typeof h);

// functions

// 1. normal function

function greet() {
  console.log("good morning all...");
}

greet() 

function wish (name){

    console.log("happy sunday..." ,  name)
}

wish("tejas") ;


function sum (a,b){
    return a+b ; 
}


console.log(sum(2,4))

console.log(sum("aman"," tka"))

console.log(sum("concat = " , "5","3"))

function diff (a,b){
    return a-b ; 
}

console.log("diff = ", diff("5" , "3"))


function multiply (a,b){
    return a*b ; 
}

console.log("multiple = ", multiply(2,4))

console.log("multiple = ", multiply("aman ","tka"))  // Not a Number

console.log("multiple = ", multiply("4","tka"))  // Not a Number


// 2. variable function 

const data = function (dt) {

    console.log("hello data " , dt)
}

data(234)

// data = function (dt) {
//     console.log(dt*dt)
// }

data(3)

//3. arrow function : 

const division = (a,b) => {

    console.log("div = " , a/b)
}


division(10 , 2)

let count = 0 ; 

const handleChange = () => {
    count++ ; 
    console.log("click me button press hua..." , count)
}



