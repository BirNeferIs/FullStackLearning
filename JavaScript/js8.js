let a = 5;

let name = "name";
let surname = "surname";

function letsLearnScope() {
    console.log(name, surname);
    if (true) {
        let name = 'name1';
        let surname = 'surname';
        console.log(name, surname);
    }
    console.log(name, surname);
}

letsLearnScope();
console.log(name, surname);

const user = {
    name: "name1",
    surname: "surname1",
    age: "age1",
    skills: ['HTML', 'JS', 'React', 'CSS', 'Python']
};

user.name = "isim"

console.log(user.age)
console.log("isim")

user.skills.push("PHP")

console.log(user)











const list = {
    names: []
}
let push = prompt("push:")
list.names.push(push)

let question = prompt("dou you want print?:")
question = question.toLowerCase()

if (question == "yes") {
    console.log(list.names)
}
