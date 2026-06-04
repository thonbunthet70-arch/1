const title = document.getElementById("main-title");
const subTitle = document.querySelector(".subtitle");
const button = document.getElementById("change-btn");
const body = document.querySelector("body");

title.innerText = "Javascripts";
title.style.color = "pink";
title.style.fontSize = "50px";
title.style.textAlign = "center";
subTitle.innerHTML = "<h1>This is my HTML</h1>";

button.addEventListener("click", function changeTheme() {
    
    if (body.style.backgroundColor === "black") {
        
        body.style.backgroundColor = "white";
        body.style.color = "black";
        title.innerText = "Light Mode Activated";
        button.innerText = "Switch to Black";
        console.log(body.style.backgroundColor)
        
    } 

    else {
        body.style.backgroundColor = "black";
        body.style.color = "white";
        title.innerText = "Dark Mode Activated";
        button.innerText = "Switch to White";
        console.log(body.style.backgroundColor)
    }
});