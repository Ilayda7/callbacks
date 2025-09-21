// callback = a function that is passed as an argument 
//            to another function.

//            used to handle asynchronous operations:
//            1. reading a file
//            2. network requests
//            3. interacting with databases


/*
hello(wait);

function hello(callback){ //callback function comes back after hello function
    console.log("Hello!");
    callback();
}

function leave(){
    console.log("Leave!");
}

function wait(){
    console.log("Wait!");
}

function goodbye(){
    console.log("Goodbye!");
}
*/

sum(displayPage, 1, 2);

function sum(callback, x, y){
    let result = x + y;
    callback(result);
}

function displayConsole(result){
    console.log(result);
}

function displayPage(result){
    document.getElementById("myH1").textContent = result;
}