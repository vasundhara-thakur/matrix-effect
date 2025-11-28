
let heading = document.querySelector("h1");
let text = heading.innerHTML;

let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";


heading.addEventListener("mouseenter", () => {
     let iteration = 0;
    setInterval(() => {
        let str = text.split("").map((char, index) => {
            if(index < iteration){
                return char;
            }
            return alphabet.split("") [ Math.floor(Math.random() * 50)] 
        }).join("");
            heading.innerHTML = str; 

            iteration += 0.9;
    }, 40);
});
