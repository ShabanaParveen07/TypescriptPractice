/* let number1= 50;
let number2= 5;
if (number1 > number2){
    console.log(`${number1} number1 is greater`)
}
else if(number1 < number2){
    console.log(`${number2} number2 is greater`)
}
else{
    console.log('Both are equal')
} */

    function largestNumber(number1: number, number2: number){
        if(number1 > number2 && number1 < number2){
            console.log(`${number1} number1 is greater`)
        }
        else{
            console.log(`${number2} number2 is greater`)
        }
    }
    largestNumber(22,78)
