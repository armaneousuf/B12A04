function onlyCharacter(str) {
    // You have to write your code here
    if (typeof str !== "string") {
        return "Invalid";
    }

    return str.split(' ').join('').toUpperCase();
}

// let result = onlyCharacter("t r ue");
// console.log(result);

