// function displayAvg(){
//     let n1=parseInt(document.getElementById("n1").value);
//     let n2=parseInt(document.getElementById("n2").value);
//     let n3=parseInt(document.getElementById("n3").value);
//     let sum=n1+n2+n3;
//     let avg=sum/3;
//     document.getElementById("res").value=avg

// }



// let n1=10;
// let n2=10;
// let n3=10;
// let sum=n1+n2+n3;
// let avg=sum/3;
// console.log("Avg of Three Numbers = ",avg);


// function displayProfit(){
//     let cost_price=parseInt(document.getElementById("c1").value);
//     let selling_price=parseInt(document.getElementById("s1").value);
//     let profit=selling_price-cost_price
//     let profit_per=(profit/cost_price)*100
//     document.getElementById("per").value=profit_per
//     document.getElementById("profit").value=profit
    // }
// let button=document.getElementById("btn")
// button.style.backgroundColor="green"



// let fname="Innomatics"
// let midName="Research"
// let lname="Labs"
// console.log(`My first name is ${fname}  My mid name is ${midName}  My last name is ${lname}`)


function checkNumber(){
    let n=parseInt(document.getElementById("ex1").value);
    if(n > 0){
        document.write("Positive Number")
    }
    else if(n < 0){
        document.write("Negative Number")
    }
    else{
        document.write("Zero")
    }
}

function checkEven(){
    let n=parseInt(document.getElementById("ex2").value);
    if(n%2===0){
        document.write("Even Number")
    } else {
        document.write("Odd Number")
    }
}


function voteEligible(){
    let age=parseInt(document.getElementById("ex3").value);
    if (age>=18){
        document.write("Eligible to Vote")
    } else {
        document.write("Not Eligible to Vote")
    }
}


function largeNum(){
    let n1=parseInt(document.getElementById("num1").value);
    let n2=parseInt(document.getElementById("num2").value);
    let n3=parseInt(document.getElementById("num3").value);
    if (n1>n2 && n1>n3){
        document.write(n1+ " greater than "+n2,",",n3)
    } else if(n2>n1 && n2>n3){
        document.write(n2+ " greater than",n1,",",n3)
    } else{
        document.write(n3+ " greater than",n1,",",n2)
    }
}


function gradeCalculate(){
    marks=parseInt(document.getElementById("ex5").value);
    if (marks>=90){
        document.write("Grade-A")
    } else if(marks>=75){
        document.write("Grade-B")
    } else if(marks>=60){
        document.write("Grade-C")
    } else if(marks>=40){
        document.write("Grade-D")
    } else{
        document.write("Fail")
    }
}


function electricityBill(){
    let bill=parseInt(document.getElementById("ex6").value);
    if(bill<=100){
        bill_amt=units*2
        document.write("Total Bill = ",bill_amt)
    } else if(bill<=200){
        bill_amt=units*3
        document.write("Total Bill = ",bill_amt)
    } else if(bill<=300){
        bill_amt=units*5
        document.write("Total Bill = ",bill_amt)
    } else if(bill>300){
        bill_amt=units*7
        document.write("Total Bill = ",bill_amt)
    }
}


function leapYear(){
    let year=parseInt(document.getElementById("ex7").value);
    if(year%400===0){
        document.write(year," is Leap Year")
    } else if(year%4===0 && year%100!=0){
        document.write(year," is not a Leap Year")
    }
}


function multiplicationTable(){
    let n=parseInt(document.getElementById("ex8").value);
    for(let i=1; i<=10; i++){
        table=n*i;
        document.write(n," x ",i ," = ",table )
        document.write("<br/>")
    }
}


function sumDigits(){
    let n=parseInt(document.getElementById("ex9").value);
    let sum=0;
    while(n>0){
        digits=n % 10;
        sum=sum+digits;
        n=parseInt(n/10)
    }
    document.write("Sum Of given Number : ",sum)
}


function reverseNum(){
    let n=parseInt(document.getElementById("ex10").value);
    let rev="";
    while(n>0){
        digit=n%10
        rev=digit
        n=parseInt(n/10);
        document.write(rev)
    }
    
}