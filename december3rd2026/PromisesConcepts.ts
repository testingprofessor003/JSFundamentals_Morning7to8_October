//What is a Promises:

//Represents the eventual completion or failure of the asynchronous operation and it's resulting value
//Imagine we have placed on order on Swiggy. Till the order is accepted we do not know whether we will receive it or not
//Once the order is accepted, it is pretty sure that the order will be delivered

//Acceptance is the equivalent of Promise

//Like a commitment whether you will fulfill or reject it

//Promises has three states:
//1. Pending State --> Initial State, operation is still running (You have placed the order on zomato)
//2. Fulfilled State --> Operation Completed Successfully (Swiggy has delivered your order succesfully)
//3. Rejected --> Operation has been rejected(Restaurant rejected the order as that item was not there)

//Once the promise is setted(Fulfilled or rejected) then it's state can never be changed

function login(username:string, password:string) : Promise<string>
{
    //Let us create an object of the promise
    //Resolve is used when you want to fulfil the promise
    //Reject is used when you want to reject it
    return new Promise<string>((resolve, reject) => {

        console.log("Logging into the application");
        if(username == 'Abhi' && password=='Test@123')
            resolve("Login Successful");

        else 
            reject("Login Not Successful, please check it around");
    });
}

console.log(login("Abhi","Test@123"));

//Whenever a promise is rejected and there is no .catch it will throw an errroor

//.then() will handle it when the promise is resolved successsfully
//.catch() will handle it when the prommise is rejected

//Try catch block is a way handling the errors encountered at the run time
try
{
    //Written the code which is prone to rejection
    login("Samir","Test@123")
        .then(msg=> console.log("Promise Resolved, ",msg))
        .catch(msg => console.log("Promise Rejected due to: ",msg));
}

catch(error)
{
    //Here we write the logic of how shall the rejection be handled
}

//.then() and .catch() are like consumers of the promise

//Promise Chaining:
//Instead of using nested callbacks we call a sequence of .then() functions

login("Abhi","Test@123")
    .then(msg => msg+" Displaying the dashboard Screen") //Returning a new Promise<string> and waits for it to be settled
    .then(msg=> "Displaying the details of the user: Abhi")
    .then(msg=> console.log(msg))
    .catch(err => console.log(err)); //Single catch at the end is sufficient to handle the rejections


interface User
{
    id:number;
    name:string;
    profession:string;
    age?:number;
}

let userOne:User = {

    id:500,
    name:"Sushmita",
    profession:"Senior QA Engineer"
};

console.log(userOne);

//Agenda is to get the user details based on the user id
function getUser(id: number): Promise<User> {
    return new Promise<User>((resolve, reject) => {
        if (userOne.id === id) {
            //Using the spread operator we will be copying the object details into another object
            resolve({ ...userOne }); //Copy the details of UserOne into another object and returns a resolved promise
        } else {

            //new Error means we are throwing an custom error message
            reject(new Error("Invalid ID"));
        }
    });
}

getUser(500)
    .then(user => console.log(user))
    //error.message will help us print the error message
    .catch(error => console.error(error.message))
    .finally() //Gets executed no matter whether the promise is fulfilled or rejected
            //Mainly used in the situations where the DB Connections need to closed or some file objects need to be closed

getUser(3)
    .then(user => console.log(user))
    .catch(error => console.error(error.message));
