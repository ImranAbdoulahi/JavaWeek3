
//Person class with name, job, and age
class Person {
    constructor(name, job, age) {
        this.name = name;
        this.job = job;
        this.age = age;
    }

exercise(){
    console.log("Running is very fun, the whole Road to Hire team should do it togther one day");
}
    //Feteches the person's job and prints it 
    fetchJob() { 
        console.log(`${this.name} is a ${this.job}.`);

    }
}

 class Programmer extends Person {
    constructor(name, job, age, languages) {
        //Inherits the name job and age from "Person"
        super(name, job, age);
        //Array of known programming languages
        this.languages = languages;
        //This tracks if the programmer is busy
        this.busy = true;
    }

    //Marks the programmer as no longer busy
    completeTask() {
        this.busy = false;
    }

    //Marks the programmer as busy
    acceptNewTask() {
        this.busy = true;
    }

    //Offers a new task and checks the availability
    offerNewTask(){
        if(this.busy) {
            console.log(`${this.name} cant accept any new tasks right now.`);
        } 
        else{
            console.log(`${this.name} would love to take on a new responsibilty.`);
        }
    }

    //Adds a new programming language to the programmer's skill set
    learnLanguage(newLang) {
        this.languages.push(newLang);
    }

    //Lists all known programming langages as a string
    listLanguage(){
        return this.languages.join(", ");
    }
}


const person1 = new Person("Dwayne", "Frontend Engineer", 22);
const c1 = new Programmer("Larry", "DevOps", 35, ["HTML", "C#", "LUA", "SQL"]);
const c2 = new Programmer("Kyre", "Janitor", 45, ["HTML", "SASS”, ”Ruby", "React"]);
const c3 = new Programmer("Lebron", "SysOps", 40,[("HTML", "CSS", "JS", "C#")]);
c1.learnLanguage("CSS");
c2.learnLanguage("C++");
c3.learnLanguage("JAVA");
console.log(c1.listLanguage());
console.log(c2.listLanguage());
console.log(c3.listLanguage());
console.log(person1);
console.log(c1);
console.log(c2);
console.log(c3);
person1.exercise();
person1.fetchJob();
