
document.getElementById('hot-btn').onclick = (e) => {
    e.preventDefault();
    document.querySelector('.card-container').className = 'card-container show-hot';
};


document.getElementById('cold-btn').onclick = (e) => {
    e.preventDefault();
    document.querySelector('.card-container').className = 'card-container show-cold';
};


document.getElementById('all-btn').onclick = (e) => {
    e.preventDefault();
    document.querySelector('.card-container').className = 'card-container';
};








function validateForm() {
    let name = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;


    if (name === "" || email === "" || phone === "") {
        alert("Please fill out all fields!");
        return false;
    }


    if (!email.includes("@gmail.com")) {
        alert("Please enter a valid @gmail.com email address.");
        return false;
    }


    if (!phone.includes("+92")) {
        alert("Please include +92 in your phone number.");
        return false;
    }


    alert("Form submitted successfully!");
    return true;
}
    