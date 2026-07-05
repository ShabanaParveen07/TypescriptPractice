/* let str:string= 'z'
if (str >= 'A' && str <='Z'){
    if (str ==='A' || str ==='E' || str === 'I'|| str === 'O' || str === 'U')
    {
        console.log("Upper case Vowel")
    }
    else{
        console.log("consonant")
    }
} 
else{
 console.log("Not upper case")
}    
 */
function uppercaseVowels(str: string){
    if(str >= 'A' && str <='Z'){
        if(str === 'A' || str === 'E'|| str ==='I' || str === 'O' || str ==='U'){
            console.log('Upper case Vowel')
        }
        else{
            console.log('consonant')
        }   
    }
    else{
        console.log('Not a Upper case')
    }
}
uppercaseVowels('U')