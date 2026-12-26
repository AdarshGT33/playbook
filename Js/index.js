// function printName(name){
//     console.log(name)
// }

// const result = printName("Radha")
// console.log("result:",result)
/**
 * output: Radha
result: undefined
result is undefined because function didn't returned anything, it logged in console but didn't return anything
 */

// function printName(name){
//     console.log(name)
//     return 1``
// }

// const result = printName("Radha")
// console.log("result:",result)
/**
 * output: Radha
result: 1
here result is 1 because function deliberately returned 1
 */

// var a
// console.log("a:", a)

// a = 13
// console.log("a:", a)

// let b = 12
// console.log("b:", b)

// b = 13
// console.log("b:", b)

// console.log("a:", a)
// var a = 10

// console.log("point:", point)
// const point = {
//     dest: "reached" || "not-reached",
//     eta: 2,
//     person: "john",
//     count: 1
// }
// console.log("point:", point)


// const result = printName("Radha")
// console.log("result:", result)

// function printName(name){
//     console.log("name:", name)
// }


// console.log("a:", a)
// var a = 10


// function multiply(a , b){
//     var result = a * b
//     return result
// }

// function sum(a , b){
//     var result = a + b
//     return result
// }

// const result = sum (20 , 20)
// const result1 = multiply( 20, 20)
// console.log("result:", result)
// console.log("result1:", result1)

// console.log("a:", a)
// let a = 10

// function outer(){
//     function inner(){
//         return "inner is nice"
//     }
//     return inner()
// }

// const func = outer
// console.log("outer function:", func());


//-----------Default Binding----------------
// function foo(){
//     console.log("foo is fooed")
//     console.log("context for foo", this)
// }

// foo()


//----------Implicit Binding-------------------
// const person = {
//     name : getName(),
//     age: 14,
//     SayHello : function (){
//         console.log("hello", this.name)
//         console.log("context of func", this)
//     }
// }

// function getName(){
//     // return "Vrindavaneshwari"
// }

// person.SayHello()

//------------Explicit Binding-----------------
// const person = {
//     name : "Radha",
//     age: 14,
//     greetName: function(a, b){
//         console.log("context binded is:", this)
//         console.log("printing args", a, b)
//         console.log("inside the greet function")
//         console.log("hey there!", this.name)
//     }
// }

// const kanhaPerson = {
//     name: "Kanha", age : 14
// }

// const ramyaPerson = {
//     name : "Ramya",
//     age : 14
// }

// person.greetName()

// person.greetName.call(ramyaPerson, 1 ,2)

// person.greetName.apply(kanhaPerson, [6 ,3])


//------------------------Bind:to invoke a function later------------------------------
// const person = {
//     name : "Radha",
//     age: 14,
//     greetName: function(a, b){
//         console.log("context binded is:", this)
//         console.log("printing args", a, b)
//         console.log("inside the greet function")
//         console.log("hey there!", this.name)
//     }
// }

// const kanhaPerson = {
//     name: "Kanha", age : 14
// }

// const ramyaPerson = {
//     name : "Ramya",
//     age : 14
// }

// const foo = person.greetName
// foo() // foo does not have context of person as greet was assigned to foo but the context was not sent at all

// const foo2 = person.greetName.bind(kanhaPerson)
// foo2()// foo2 is binded with the Kanha's context

//------------------------------new keyword: just an empty obj-> {}--------------------------------------------------
// function Person(name, age, gender, phone) {
//   this.name = name;
//   this.age = age;
//   this.gender = gender;
//   this.phone = phone;
//   console.log("log at func end")
// }
// //new creates a new empty obj and fills it with Person, or constructor assigns values in it
// const chicPerson = new Person("Chic", 23, "male", 2345292923)

// console.log("calling chic obj", chicPerson)

// new > explicit > implicit > default

//Example

function printThis(params){
    console.log("printthis function",this)
}

const obj = {
    a : 10,
    b : 30,
    c : printThis,
    d : function (params){
        console.log("d",this)
        printThis()
        let x = this.c;
        x()
        this.c()
        console.log(this.c == printThis)
    }
}

obj.d()// call site-> yes, context provided -> yes