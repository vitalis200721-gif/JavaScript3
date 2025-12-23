const form = document.getElementById("userForm");
const removeBtn = document.getElementById("removeLast");

const users = []; 

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

   
    if (!name) {
        console.log("The name is empty");
        return;
    }

    if (!email) {
        console.log("The email is empty");
        return;
    }

    if (!password) {
        console.log("The password is empty");
        return;
    }

    if (password.length < 8) {
        console.log("The password must be at least 8 characters");
        return;
    }

   
    const discount = Math.floor(Math.random() * 40) + 1;

    
    const user = {
        name: name,
        email: email,
        password: password,
        discount: discount
    };

    console.log("User created:", user);

    
    users.push(user);

    
    console.log("All users:", users);

    
    form.reset();
});


removeBtn.addEventListener("click", function () {
    if (users.length === 0) {
        console.log("The array is empty");
        return;
    }

    const removedUser = users.pop();
    console.log("User removed:", removedUser);
    console.log("Updated array:", users);
});
