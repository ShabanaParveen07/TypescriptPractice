// scope variale is accessible in function and block 
function scopeVariable(){
    if(true){
        var msg='Hello Shabana'
        let name='parveen'
        const last='shaik'
        console.log(msg)
        //console.log(name)
        //console.log(last)
    }
    console.log(msg)
    console.log(name)
    console.log(last)
}
scopeVariable()