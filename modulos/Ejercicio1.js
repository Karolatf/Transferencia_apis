//Ejercicio 1: Usuarios activos y sus publicaciones

//Una funcioj que obtiene todo0s los usuarios (users)
const obtenerUsuarios = async () => {
    //Peticion GET a users
    let respuesta = await fetch ('http://localhost:3000/users');
    //Se convierte a JSON
    let usuarios = await respuesta.json();
    //Se retornan los usuarios
    return usuarios;
};

//Una funcion que obtiene todas las publicaciones (posts)
const obtenerPublicaciones = async () => {
    //Peticion GET a posts
    let respuesta = await fetch ('http://localhost:3000/posts');
    //Se pasaa a JSON
    let publicaciones = await respuesta.json();
    //Devolvemos las publicaciones
    return publicaciones;
};

//Esta es la funcion principal que resuelve el ejercicio 1 
export const ejercicio1 = async () => {
    //Traemos los usuarios y publicaciones a la vez
    let usuarios = await obtenerUsuarios();
    let publicaciones = await obtenerPublicaciones();

    //Aqui se crea el listado "final" con un array vacio
     let resultado = [];

    //Con un ciclo for recorremos cada usuario
    for (let usuario of usuarios){
        //Se cuenta cuantas publicaciones tiene este usuario
        let cantidadPublicaciones = 0;

        //Revisamos o recorremos cada publicacion
        for (let publicacion of publicaciones){
            //Si el userId coincide con el id del usuario
            if (publicacion.userId === usuario.id){
                //Aumentamos en 1 la cantidad de publicaciones
                cantidadPublicaciones++;
            }
        }

        //Agrego el usuario con su cantidad de publicaciones al resultado
        resultado.push({
            nombre: usuario.name,
            cantidadPublicaciones: cantidadPublicaciones
        });
    }

    //Se muestra el resultado en consola
    console.log (resultado);
};

//Llamamos o ejecutamos a la funcion principal
// ejercicio1();




