async function obtenerClientes() {
    const respuesta = await axios.get(
        "http://localhost:3000/clientes"
    );

   console.log(respuesta);
console.log(respuesta.data);
}
//ingreso de clientes
async function crearclientes() {
    const nuevocliente= {
        nombre:"Nuñez Marcos",
        correo:"maradrinunez@gmail.com",
        telefono:"3816454993"
    }
    const respuesta =await axios.post(
        "http://localhost:3000/clientes",nuevocliente
    )
    console.log(respuesta)
    console.log(respuesta.data)
    
}
//ingresar datos con formularios
const formulario = document.getElementById("formCliente");

formulario.addEventListener("submit", crearCliente);

async function crearCliente(evento) {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;

    const nuevoCliente = {
        nombre,
        correo,
        telefono
    };

    const respuesta = await axios.post(
        "http://localhost:3000/clientes",
        nuevoCliente
    );

    console.log(respuesta.data);

    alert("Cliente guardado correctamente");
}
//crearlientes();
console.log(axios); 
