// odd/even 
let even=12;
(!even%2==0)?console.log("even number"):console.log("odd number");

// age 
const age=17;
(age>=18)?console.log("Eligible"):console.log("Not Eligible");

// max number
let number=501;
(number>500)?console.log("max"):console.log("min");

// +ve/-ve 
const num=9;
(num>0)?console.log("Positive"):(num<0)?console.log("Negative"):console.log("0");

// grade
var grade=8;
(grade>=90)?console.log("A"):(grade>=80)?console.log("B"):(grade>=70)?console.log("C"):
(grade>=35)?console.log("D"):console.log("Fail");

// divisibility 
let visible=24;
(visible%5==0)?console.log("true"):(visible%11==0)?console.log("true"):
    console.log("false");
    
// leap year 
var year=2016;
(year%4==0)?console.log("Leap Year"):console.log("No Leap Year");
    
// login system 
let userName="Shalini";
let Password="12345";
let user="Shalini";
let passCode="12345";
(userName==user&& Password==passCode)?console.log("login successfully"):
(userName!=user&& passWord!=passCode)  
  console.log("Invalid login");
 
// days 
let day=5;
switch (day){
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("tuesday");
        break;
    case 4:
        console.log("wednesday");
        break;
    case 5:
        console.log("thursday");
        break;
    case 6:
        console.log("friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day");
    
} 

// traffic 
const light="yellow"
switch (light) {
    case "Red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Ready");
        break;
    case "Green": 
        console.log("go");
        break;   
    default:
        console.log("Invalid color");
        break;
}

// min 
var number1=10;
var number2=20;
var number3=3;
(number1<number2 && number1<number3)?console.log("number1 is smallest"):
(number2<number3)?console.log("number2 is smallest"):
console.log("number3 is smallest");

// triangle (doubt)
let leftside=10;
let rightside=2;
let bottom=20;
(leftside==rightside && leftside==bottom)?console.log("scalene"): 
(rightside==bottom||bottom==leftside||leftside==rightside)?console.log("isosless"): 
console.log("equilateral");   

// bmi 
function print(weight,height)
{
    return weight/(height*height)
}
console.log(print(75,1.75));

let bmi=24.5;
(bmi<18.5)?console.log("underweight"):(bmi<=24.9)?
console.log("normal"):(bmi<=29.9)?console.log("over weight"):
console.log("obese");

// eb bill 
let unit=201;
(unit<=100)?console.log("3rs for 1 unit"):(unit<=200)?
console.log("6rs for 1 unit"):console.log("10rs for 1 unit");

//   Password check   
let letter="a,b,c";
let Number="1,2,3";
let specialCharacter="!,@";
let passWord="abc123!@";
(passWord.length==8 &&letter&&Number&&specialCharacter)?console.log("Strong"):
(passWord.length==6 &&letter&&Number&&specialCharacter)?
console.log("medium"):console.log("weak");

// character type finder 
const vowel="a";
const digit="1";
const special="!";
const char="s";
(char==vowel)?console.log("vowel"):(char==digit)?
console.log("digit"):(char==special)?
console.log("special character"):
console.log("consonant");

// shop 
const amount =900;
const discount=10;
const discount1=5;
(amount>=1000)?console.log(amount*(100-discount)/100):
(amount>=500)?console.log(amount*(100-discount1)/100):
console.log("no discount");

// attendence
let attendence=50;
(attendence<75)?console.log("withheld"):
(attendence>=75)?console.log("pass"):
console.log("fail");

// simple calculator 
let digit1=10;
let digit2=15;
let operator="+";
switch (operator) {
    case "+":
        console.log(digit1+digit2);
        break;
    case "-":
        console.log(digit1-digit2);
        break;
    case "*":
        console.log(digit1*digit2);
        break;
    case "/":
        console.log(digit1/digit2);
        break;
    case "%":
        console.log(digit1%digit2);
        break;
    default:
        console.log("Invalid operator");
        break;
}
// polindome 
const polindrome="232"
const split=polindrome.split('').reverse().join('');

(polindrome==split)?console.log("this is polindome"):
console.log("not polindrome");

// add function 
function add(a,b) 
{
    return a+b
}  
console.log(add(10,10));

// even function 
function boolean() 
{
    return 4%2===0
} 
console.log(boolean(2));
 
// max of 3 numbers 
function max(a,b,c) {
    return Math.max(a,b,c)
}
console.log(max(10,20,30));

// string reverse 
function strreverse(str){
    return  str.split('').reverse().join('') 
}
console.log(strreverse("shalini"));

// get grade
function grade1(score) {
    (score>=90)? console.log('A'):
    (score>=80)?console.log('B'):
    (score>=70)?console.log('C'):(score>=35)?console.log('D'):
    console.log("Fail");
}
console.log(grade1(30));
 
let prime=(num)=>{    
    if (num==2||num==3||num==5||num==7) {
        return true;
    } else if(num>=1){
        return false;   
    } else if(num%2==0){
        return false;
    } else if(num%3==0){
        return false;
    } else if(num%5==0){
        return false;
    } else if(num%7==0){
        return false;
    }else{
        return true;
    }
}
console.log(prime(20));

function payment(cash,type) {
    if (type==="loan") {
        cash=10000*12/100;
        return cash;
    } else {
        cash=10000*5/100;
        return cash;
     
    }
}
console.log(payment(10000,"loan"));

let a=8;
if(!a===8) {
    console.log("true");
} else {
    console.log("false");
}

// for (let row=1;row<=3;row++) {
//     let index=" ";
//     for (let col=1;col<=5;col++) {
//         number+=row;
//     }
//     console.log(number);
// }