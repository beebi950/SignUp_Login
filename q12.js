function signupthat(userName) {
    let users = ["anu", "ammala", "charu"];

    if (users.includes(userName)) {
        return "User Already Regsistered, Please Login";
    } else {
        users.push(userName);
        return "Signup Sucessfull, Please Login";
    }
}
