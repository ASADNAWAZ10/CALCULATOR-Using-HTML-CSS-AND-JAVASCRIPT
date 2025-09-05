let display = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let buttonArray = Array.from(buttons);
// console.log(buttonArray);

let values = "";

buttonArray.forEach((btn) => {
    // console.log(btn);

    btn.addEventListener('click', (e) => {
        if (e.target.innerHTML == "DEL") {
            values = values.substring(0, values.length - 1);
            display.value = values;
        } else if (e.target.innerHTML == "AC") {
            values = "";
            display.value = values;
        } else if (e.target.innerHTML == "=") {
            values = eval(values);
            display.value = values;
        } else {
            values += e.target.innerHTML;
            display.value = values;
            // console.log(e.target.innerHTML);
        }

    })
})
