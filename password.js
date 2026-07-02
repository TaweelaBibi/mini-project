// Input field
const password = document.getElementById("password");

// Buttons
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

// Settings
const length = document.getElementById("length");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

// Characters
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+{}[]<>?/";

// Generate Button
generateBtn.addEventListener("click", function () {

    let allChars = "";
    let generatedPassword = "";

    // Check selected options
    if (uppercase.checked) {
        allChars += upperChars;
    }

    if (lowercase.checked) {
        allChars += lowerChars;
    }

    if (numbers.checked) {
        allChars += numberChars;
    }

    if (symbols.checked) {
        allChars += symbolChars;
    }

    // If nothing selected
    if (allChars === "") {
        alert("Please select at least one option!");
        return;
    }

    // Generate Password
    for (let i = 0; i < length.value; i++) {

        let randomIndex = Math.floor(Math.random() * allChars.length);

        generatedPassword += allChars[randomIndex];
    }

    password.value = generatedPassword;

});

// Copy Button
copyBtn.addEventListener("click", function () {

    if (password.value === "") {
        alert("Generate a password first!");
        return;
    }

    navigator.clipboard.writeText(password.value);

    alert("Password copied successfully!");
});