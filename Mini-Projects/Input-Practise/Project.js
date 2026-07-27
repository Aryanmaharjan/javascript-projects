let marks = 100;
let grade;
const student = {
    StudentName : "Aryan",
    English : 70,
    Math : 80,
    Science : 100,
}

console.log(student["StudentName"]);

if(marks >= 90 && marks <= 100){
    grade = "A";
}else if(marks >= 70 && marks <=80){
    grade = "B";
}else if(marks >= 60 && marks <=70){
    grade = "C";
}else{
    console.log("You are Failed")
}

let sum = student.English + student.Math + student.Science;
let percentage = sum/3;

if(percentage >= 90){
    console.log("You are passed")
}else{
    console.log("You are Failed")
}


console.log(sum)
console.log("Your percantage" , percentage)