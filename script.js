function validate() {
    document.getElementById('fnameError').innerHTML = "";
    document.getElementById('lnameError').innerHTML = "";
    document.getElementById('emailError').innerHTML = "";
    document.getElementById('passError').innerHTML = "";
    document.getElementById('genderError').innerHTML = "";
    document.getElementById('skillError').innerHTML = "";
    document.getElementById('cityError').innerHTML = "";

    var fname = document.getElementById('fname').Value;
    var lname = document.getElementById('lname').value;
    var email = document.getElementById('email').value;
    var pass = document.getElementById('pass').value;
    var gender = document.querySelector('input[name="gen"]:checked');
    var skills = document.querySelector('input[name="skill"]:checked');
    var city = document.getElementById('city').value;
    if (fname == "") {
        document.getElementById('fnameError').innerHTML = "FirstName is required";
        return false;
    }
    if (lname == "") {
        document.getElementById('lnameError').innerHTML = "LastName is required";
        return false;
    }
    if (email == "") {
        document.getElementById('emailError').innerHTML = "Email is required";
        return false;
    }
    if (pass == "") {
        document.getElementById('passerror').innerHTML = "password is required";
        return false;

    }
    if (!gender) {
        document.getElementById('genderError').innerHTML = "select your gender";
        return false;
    }
    if (skills.length == 0) {
        document.getElementById('skillError').innerHTML = "select at least one skill";
        return false;
    }
    if (city == "") {
        document.getElementById('cityError').innerHTML = "select your city";
        return false;
    }
    return true;
}

