/* let number1: number = 90
let number2: number = 30
let number3: number = 40
if (number1 >= number2 && number1 >= number3){
    console.log("number1 is greater")
}
else if(number2>=number3 && number2 >= number3 ){
    console.log("number2 is greater")
}
else{
    console.log("number3 is greater")
} */

    function threeLargestNum(num1:number,num2:number,num3:number){
        if (num1 >= num2 && num1 >= num3){
            console.log("number1 is greater")
        }
        else if(num2 >= num3 && num2 >= num3){
            console.log("number2 is greater")
        }
        else{
            console.log("number3 is greater")
        }
    }
    threeLargestNum(22,34,56)