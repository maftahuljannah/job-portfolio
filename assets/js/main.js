//Live date&time

function updateDateTime(){
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'

    };
    const datetimeElement = document.getElementById('datetime');
    if(datetimeElement){
     datetimeElement.innerHTML = now.toLocaleDateString('en-US', options);
    }
}

setInterval(updateDateTime, 1000);
updateDateTime();

// contact verification

function validateContactForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {
        alert("Please fill all fields!");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Enter a valid email!");
        return false;
    }

    if (phone.length < 10) {
        alert("Enter valid phone number!");
        return false;
    }

    if (message.length < 5) {
        alert("Message too short!");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}