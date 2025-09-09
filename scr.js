let toggle = document.querySelector(".btn")
let menu=document.querySelector(".right")

let i = document.querySelector("#bar")

//
toggle.addEventListener("click", () => {
    if (i.classList.contains("fa-bars")) {
        i.classList.remove("fa-bars")
        i.classList.add("fa-xmark")
        menu.style.display="block"
       
      

    } else {
        i.classList.remove("fa-xmark")
        i.classList.add("fa-bars")
       
         menu.style.display="none"
        

    }
}

)