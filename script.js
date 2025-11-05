// var username="ahmed"
// var password="ahmed123"
// var prompteduserName= prompt("Enter your user name")
// var promptpassword=prompt("Enter the password")
// if(username===prompteduserName){
//     console.log("Correct username");
//     if(password===promptpassword){
//         console.log("correct password");
//         alert("Login Sucessfull!")    
//     }

// else {
//     console.log("Wrong password");

// }
// }
// else{
//     console.log("wrong username and correct password");
//     alert("Access Denied")
// var marks=+prompt ("Enter your marks")
// if(marks>=70){
//     console.log("Congrats you are passed");

// }
// else{
//     console.log("you are Failed");

// }

// new
// var uservalue = prompt("Colddrink name")

// if (uservalue == "Cola next") {

//     var amount = 200;
//     console.log(`The amount  of this drink is ${amount}`)
// }

// else if(uservalue =="Pakola"){
//     var amount=150
//     console.log(`The amount  of this drink is ${amount}`)

// }

// else if(uservalue =="Fizup"){
//     var amount=250
//     console.log(`The amount  of this drink is ${amount}`)

// }
// else{
//     console.log(`This drink is not in stock`)
// }

var marks = Number (prompt("Enter your marks"))
var attendance = Number (prompt("Enter your attendance"))

if(marks == 70 && attendance ==70 ){
     console.log(`A`)
}else if(marks == 80 && attendance == 70){
    console.log(`A+`)
}else if(marks == 40 && attendance == 50){
    console.log(` Your grade is D`)
}