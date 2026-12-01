//your JS code here. If required.
let btn = document.getElementById("btn");
let ip = document.getElementById("ip");
let output = document.getElementById("output");

btn.onclick = function () {

    let num = Number(ip.value);

    // Promise 1: Initial value
    new Promise((resolve, reject) => {
        setTimeout(() => {
            output.innerText = `Result: ${num}`;
            resolve(num);
        }, 2000);
    })

    // Promise 2: Multiply by 2
    .then((data) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                let result = data * 2;
                output.innerText = `Result: ${result}`;
                resolve(result);
            }, 2000);
        });
    })

    // Promise 3: Subtract 3
    .then((data) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                let result = data - 3;
                output.innerText = `Result: ${result}`;
                resolve(result);
            }, 1000);
        });
    })

    // Promise 4: Divide by 2
    .then((data) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                let result = data / 2;
                output.innerText = `Result: ${result}`;
                resolve(result);
            }, 1000);
        });
    })

    // Promise 5: Add 10
    .then((data) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                let result = data + 10;
                output.innerText = `Final Result: ${result}`;
                resolve(result);
            }, 1000);
        });
    });

};