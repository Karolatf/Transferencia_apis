//Ejercicio 3: Busqueda especifica de informacion

//Una funcion que obtiene todas las publicaciones (posts)
const obtenerPublicaciones = async () => {
    //Peticion GET a posts
    let respuesta = await fetch ('http://localhost:3000/posts');
    //Se pasa a JSON
    let publicaciones = await respuesta.json();
    //Devolvemos las publicaciones
    return publicaciones;
};

//Una funcion que obtiene todos los comentarios (comments)
const obtenerComentarios = async () => {
    //Peticion GET a comments
    let respuesta = await fetch ('http://localhost:3000/comments');
    //Se convierte a JSON
    let comentarios = await respuesta.json();
    //Se retornan los comentarios
    return comentarios;
};

//Esta es la funcion principal que resuelve el ejercicio 3
export const ejercicio3 = async (idPublicacion) => {
    //Traemos las publicaciones y comentarios a la vez
    let publicaciones = await obtenerPublicaciones();
    let comentarios = await obtenerComentarios();

    //Buscamos la publicacion especifica por su id
    //Null significa que aun no hemos encontrado nada
    let publicacionEncontrada = null;

    //Con un ciclo for recorremos cada publicacion
    for (let publicacion of publicaciones){
        //Si el id coincide con el id que buscamos
        //Usamos == para comparar valores sin importar el tipo
        if (publicacion.id == idPublicacion){
            //Guardamos la publicacion encontrada
            publicacionEncontrada = publicacion;
        }
    }

    //Validamos si encontramos la publicacion
    if (publicacionEncontrada === null){
        //Si no existe mostramos un mensaje y terminamos
        console.log("La publicacion no existe");
        return;
    }

    //Se cuenta cuantos comentarios tiene esta publicacion
    let numeroComentarios = 0;

    //Revisamos o recorremos cada comentario
    for (let comentario of comentarios){
        //Si el postId coincide con el id de la publicacion
        //Usamos == para comparar valores sin importar el tipo
        if (comentario.postId == idPublicacion){
            //Aumentamos en 1 el numero de comentarios
            numeroComentarios++;
        }
    }

    //Creamos el objeto con la informacion detallada
    let resultado = {
        //El titulo viene de la propiedad title del objeto publicacion
        titulo: publicacionEncontrada.title,
        //El contenido viene de la propiedad body que trae el texto completo
        contenido: publicacionEncontrada.body,
        //El numero de comentarios que contamos en el ciclo anterior
        numeroComentarios: numeroComentarios
    };

    //Se muestra el resultado en consola
    console.log (resultado);
};

//Llamamos o ejecutamos a la funcion principal con el id de la publicacion
// ejercicio3(5);