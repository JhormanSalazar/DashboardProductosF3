//variables globales del formulario
import obtenerUsuario from "./local.js";

const d = document;
let nameInput = d.querySelector('#productos-select');
let priceInput = d.querySelector('#precio-pro');
let stockInput = d.querySelector('#stock-pro');
let descripcionInput = d.querySelector('#des-pro');
let imagen = d.querySelector('#imagen-pro');
let btnCreate = d.querySelector('.btn-create');
let btnEdit = d.querySelector(".btn-update");
let productUpdate = null;

//evento al boton del formulario
btnCreate.addEventListener('click', () =>{
    //alert("producto :"+ nameInput.value );
    localStorage.removeItem("productEdit"); // Eliminar si no se edita
    let dataProduct = getDataProduct();
    sendDataProduct(dataProduct)
});

btnEdit.addEventListener('click', () =>{
    let dataProduct = getDataProduct();
    sendUpdateProduct(dataProduct);
});

//evento al navegador para comprobar si recargo la pagina
d.addEventListener("DOMContentLoaded", ()=>{
    obtenerUsuario();
    productUpdate = JSON.parse(localStorage.getItem("productEdit"));
    if(productUpdate != null){
        updateDataProduct();
        btnCreate.classList.add("d-none");
        btnEdit.classList.remove("d-none");
    }
});

//funcion para validar el formulario y
//obtener los datos del formulario
let getDataProduct = () => {
    //validar formulario
    let product;   
    if (nameInput.value && priceInput.value && stockInput.value && descripcionInput.value && imagen.src) {
        product = {
            nombre: nameInput.value,
            descripcion: descripcionInput.value,
            precio: precioInput.value,
            stock: stockInput.value,
            imagen: imagen.src
        }
        precioInput.value = "";
        descripcionInput.value = "";
        stockInput.value = "";
        imagen.src = "https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg";
        console.log(product);
    }else{
        alert("todos los campos son obligatorios");
    }

    return product;
}; 


//funcion para recibir los datos y
//realizar la peticion al servidor
let sendDataProduct = async (data)=>{
    let url = "http://localhost/backend-apiCrud/productos";
    try {
        let respuesta = await fetch(url,{
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(data)
        });
        if (respuesta.status === 406) {
            alert("Los datos enviados no son admitidos");
        }else{
            let mensaje = await respuesta.json();
            alert(mensaje.message);
            // location.href = "../listado-pro.html";
        }
    } catch (error) {
        console.log(error);
    }
};

//funcion para editar el producto
let updateDataProduct = ()=>{
    if (productUpdate) {
        // Llenar los campos del formulario con los valores de productEdit
        nameInput.value = productUpdate.nombre || "";
        priceInput.value = productUpdate.precio || "";
        stockInput.value = productUpdate.stock || "";
        descripcionInput.value = productUpdate.descripcion || "";
        imagen.src = productUpdate.imagen || "https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg";

        // Alternar el botón de crear y editar
        btnCreate.classList.add("d-none");
        btnEdit.classList.remove("d-none");
    } else {
        console.error("No se encontró información en productEdit para llenar el formulario.");
    }
}

//funcion para realizar la peticion al servidor
let sendUpdateProduct = async ( pro )=>{
    let url = "http://localhost/backend-apiCrud/productos";
    try {
        let respuesta = await fetch(url,{
            method: "PUT",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(pro)
        });
        if (respuesta.status === 406) {
            alert("Los datos enviados no son admitidos");
        }else{
            let mensaje = await respuesta.json();
            alert(mensaje.message);
            location.href = "../listado-pro.html";
        }
    } catch (error) {
        console.log(error);
    }
}

