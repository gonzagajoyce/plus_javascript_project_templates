const add = (step) => {
    // We gave the number element an id of number so we can use that to get
    let numberElement = document.getElementById("number");
    // We can use the innerText property to get the text inside the element
    let number = numberElement.innerText;
    // The text we get from the element is a string, so we need to convert it to a number
    number = parseInt(number) + step;
    numberElement.innerText = number;
};

