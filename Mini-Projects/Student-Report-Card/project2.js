// let grade;
// let result;

// const student = {
//     name: "Aryan",
//     English: 70,
//     Math: 80,
//     Science: 100
// }
// console.log("Name: ",student.name)
// console.log("English: ",student.English)
// console.log("Math: ",student.Math)
// console.log("Science",student.Science)

// let sum = student.English  + student.Math + student.Science
// console.log("Total sum: ",sum)

// let percentage = sum/3;
// console.log("Percantage: ",percentage)

// if(percentage>=100){                                                                      //
//     grade = "A";
// }else if(percentage<=90){
//     grade = "B";
// }else if(percentage<=80){
//     grade = "c";
// }else{
//     console.log("You are Failed")
// }
// console.log("Your Grade is:",grade);

// if(result<50){
//     result = "Pass"
// }else{
//     result = "Fail"
// }

// console.log("Result: ",result);
let grade;
let result;

const student = {
    name: "Aryan",
    English: 70,
    Math: 80,
    Science: 100
};

console.log("========== Student Report ==========");
console.log("Name:", student.name);
console.log("English:", student.English);
console.log("Math:", student.Math);
console.log("Science:", student.Science);

let sum = student.English + student.Math + student.Science;
let percentage = sum / 3;

if (percentage >= 90) {
    grade = "A";
} else if (percentage >= 80) {
    grade = "B";
} else if (percentage >= 70) {
    grade = "C";
} else if (percentage >= 60) {
    grade = "D";
} else {
    grade = "Fail";
}

if (
    student.English >= 35 &&
    student.Math >= 35 &&
    student.Science >= 35
) {
    result = "Pass";
} else {
    result = "Fail";
}

console.log("Total:", sum);
console.log("Percentage:", percentage);
console.log("Grade:", grade);
console.log("Result:", result);