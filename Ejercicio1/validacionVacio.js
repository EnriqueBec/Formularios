const formulario = document.getElementById("registro");
const nombre = document.querySelector("#nombre");

formulario.addEventListener("submit", function(e){
    e.preventDefault();
    if(nombre.value.trim() === ""){
        alert("El nombre es obligatorio");
    }else{
        console.log("Bienvenido")
    }
});
