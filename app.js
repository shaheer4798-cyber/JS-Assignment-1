// ODD OR EVEN

var number = prompt("Enter a number for print")
console.log(number);


console.log("")
// PASS OR FAIL

var studentscore = 53;
if (studentscore >= 50) {
    console.log("Student Result is ","PASS")
}
else{
    console.log("Student Result is ", "FAIL")
}

// SIMPLE COUNTER
console.log("")
console.log("Simple Counter")

var i = 1
for (var i = 1; i <= 10; i++) {
    console.log(i)
}

console.log("")
console.log("Countdown Clock")

// COUNTDOWN CLOCK

var i = 10;
for (var i = 10; i >= 1; i--) {
    console.log(i);
}
console.log("Blast off!");


// MULTIPLICATION TABLE

console.log("")
console.log("Table")


var table = prompt("Enter a number for table");

for (var i = 1; i <= 10;) {
    var multiply = table * i;
    console.log(table, "x" , i , "=" , multiply)
    i++
}


console.log("")
console.log("Username & Password Login")


var username = "Shaheer";
var password = 145521;
if (username == "Shaheer") {

    if(password == 145521) {
        console.log("Login Successfull")
    }
    else{
        console.log("Incorrect Password")
    }
}
else{
    console.log("User Not Found")
}


console.log("")
console.log("Shopping Discount")
console.log("")

var buyer = "member"
var bill = 100;
if (buyer == "member") {
    if (bill >= 100){
        console.log("you're Eligible For Discount")
    }
    else{
        console.log("Your bill is not enough for discount")
    }
}
else{
    console.log("You are not the member")
}








