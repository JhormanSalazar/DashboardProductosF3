const d = document;
    let userInput = d.querySelector("#usuarioForm");
    let passInput = d.querySelector("#contraForm");
    let btnLogin = d.querySelector(".btnLogin");


//varibales globales del formulario de login
document.addEventListener("DOMContentLoaded", () => {
    //evento al boton del formulario
    btnLogin.addEventListener("click", () => {
        let dataForm = getData();
        if (dataForm) {
            sendData(dataForm);
        } else {
            console.error("Formulario inválido: usuario o contraseña faltantes.");
        }
    });
});

//funcion para validar el formulario
//obtener datos del formulario
let getData = () => {
    //validar formulario
    let user;   
    if (userInput.value && passInput.value) {
        user = {
            usuario: userInput.value,
            contrasena: passInput.value
        }
        userInput.value = "";
        passInput.value = "";
    }else{
        alert("El usuario y la contraseña es obligatorio");
    }
    console.log(user);
    return user;
}; 


//funcion para recibir los datos y
//realizar la peticion al servidor

let sendData = async (data) => {
    let url = "http://localhost/backend-apiCrud/login";
    try {
        let respuesta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        console.log("Estado de la respuesta:", respuesta.status);
        if (respuesta.status === 401) {
            alert("El usuario y/o la contraseña es incorrecto");
        } else if (respuesta.ok) {
            let userLogin = await respuesta.json();
            alert(`Bienvenido: ${userLogin.usuario}`);
            localStorage.setItem("userLogin", JSON.stringify(userLogin));
            location.href = "../index.html";
        } else {
            alert("Error inesperado en el servidor. Por favor, intenta nuevamente.");
            console.error("Respuesta inesperada:", respuesta);
        }
    } catch (error) {
        alert("Error de conexión con el servidor. Verifica tu red.");
        console.error("Error al realizar la petición:", error);
    }
};
