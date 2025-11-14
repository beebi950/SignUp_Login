function signupthat(userName) {
    let users = ["anu", "ammala", "charu"];

    if (users.includes(userName)) {
        return "User Already Regsistered, Please Login";
    } else {
        users.push(userName);
        return "Signup Sucessfull, Please Login";
    }
}

//branch of code

function login(userName, password) {
    let users = ["rahul", "sita", "geeta", "banu"]; 
    let correctPassword = "Emp@123";

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    } 
    else {
        if (password === correctPassword) {
            return "Login Successful...";
        } else {
            return "Wrong Password....";
        }
    }
}


console.log(login("rahul", "Emp@123"));  
console.log(login("rahul", "abc123"));    
console.log(login("tom", "Emp@123"));    