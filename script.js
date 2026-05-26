// Get elements
const heading = document.getElementById("heading");
const name = document.getElementById("name");
const btn = document.getElementById("btn");
const box1 = document.getElementById("box-1");
const box2 = document.getElementById("box-2");
const box3 = document.getElementById("box-3");
const box4 = document.getElementById("box-4");

// EventListener to add name on greeting
btn.addEventListener('click', () => {
    heading.innerText = `Hello , ${name.value}`;
});

// EventListener to add background color of boxes
box1.addEventListener("click", () =>{
    box1.style.backgroundColor = "red";
})

box2.addEventListener("click", () =>{
    box2.style.backgroundColor = "blue";
})

box3.addEventListener("click", () =>{
    box3.style.backgroundColor = "green";
})

box4.addEventListener("click", () =>{
    box4.style.backgroundColor = "yellow";
})
