const formulario = document.getElementById("form2");
const key = document.querySelector("#password");

formulario.addEventListener("submit", function(e){
    e.preventDefault();
    if(key.value.trim() === "" && key.value.length < 8){
        formulario.style.backgroundColor = "red";
    }else{
        formulario.style.backgroundColor = "green";
    }
});
