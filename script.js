
console.log("1. Password Validation");
//1. Password Validation

function validPassword(password){
    if(password.length < 8){
        throw "password is too short";
    }

    let num = false;

    for(let i=0; i< password.length; i++){
        if(password[i] >= "0" && password[i] <= "9"){
            num = true;
        }
    }

    if(num === false){
        throw "password must have at least one number";
    }

    return "Password is valid";
}


//testing
try{
    console.log(validPassword("helloworldJS4"));
}
catch(error){
    console.log("Error:", error);
}



//-----------------------------------------------

console.log("2. calculateSquareRoot(number)");
//2. a function calculateSquareRoot(number)

function calculateSquareRoot(number){
    if (typeof number !== "number"){
        throw "Please enter a number";
    }

    if (number<0){
        throw "Negative numbers are not allowed";
    }

    return Math.sqrt(number);
}

//testing

try{
    console.log(calculateSquareRoot());
} 
catch (error){
    console.log("Error:", error);
}



//-----------------------------------------------

console.log("3. Error and Debug");
//3. Error and Debug

function add(a,b){
    debugger;
    console.log("a =", a);
    console.log("b =", b);

    let total = a + b;
    return total;
}


// error handling 
try {
    console.log(add(6,5));
}
catch(error){
    console.log("Error:", error);
}