
//Ejercicio 4: Eliminacion logica y validacion de datos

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

//Una funcion que elimina una publicacion por su id
const eliminarPublicacion = async (idPublicacion) => {
    //Peticion DELETE a la publicacion especifica
    //Template literals permiten insertar variables en la URL
    let respuesta = await fetch (`http://localhost:3000/posts/${idPublicacion}`, {
        //El metodo DELETE elimina el recurso
        method: 'DELETE'
    });
    //Retornamos la respuesta
    return respuesta;
};

//Una funcion que valida si una publicacion fue eliminada
const validarEliminacion = async (idPublicacion) => {
    //Hacemos una nueva consulta GET para verificar
    let respuesta = await fetch (`http://localhost:3000/posts/${idPublicacion}`);
    //Verificamos el codigo de estado de la respuesta
    //404 significa que el recurso no fue encontrado
    if (respuesta.status === 404){
        //Si da 404 es porque se elimino correctamente
        return null;
    }
    //Si existe convertimos a JSON
    let resultado = await respuesta.json();
    //Retornamos el resultado de la consulta
    return resultado;
};

//Esta es la funcion principal que resuelve el ejercicio 4
export const ejercicio4 = async (idPublicacion) => {
    //Traemos las publicaciones y comentarios a la vez
    let publicaciones = await obtenerPublicaciones();
    let comentarios = await obtenerComentarios();

    //Buscamos si la publicacion existe
    let publicacionExiste = false;

    //Con un ciclo for recorremos cada publicacion
    for (let publicacion of publicaciones){
        //Si el id coincide con el id que buscamos
        //Usamos == para comparar valores sin importar el tipo
        if (publicacion.id == idPublicacion){
            //La publicacion existe
            publicacionExiste = true;
        }
    }

    //Si la publicacion no existe mostramos mensaje y terminamos
    if (!publicacionExiste){
        console.log("La publicacion no existe");
        return;
    }

    //Se verifica si tiene comentarios asociados
    let tieneComentarios = false;

    //Revisamos o recorremos cada comentario
    for (let comentario of comentarios){
        //Si el postId coincide con el id de la publicacion
        //Usamos == para comparar valores sin importar el tipo
        if (comentario.postId == idPublicacion){
            //La publicacion tiene comentarios
            tieneComentarios = true;
        }
    }

    //Verificamos si tiene comentarios
    if (tieneComentarios){
        //Si tiene comentarios no se puede eliminar
        console.log("No se puede eliminar la publicacion porque tiene comentarios");
    } else {
        //Si no tiene comentarios procedemos a eliminar
        await eliminarPublicacion(idPublicacion);
        
        //Validamos el resultado mediante una nueva consulta
        let validacion = await validarEliminacion(idPublicacion);
        
        //Si validacion es null significa que se elimino correctamente
        if (validacion === null){
            console.log("Publicacion eliminada correctamente");
        }
    }
};

//Llamamos o ejecutamos a la funcion principal con el id de la publicacion
// ejercicio4(1); // No se puede eliminar
// ejercicio4(9);// Se puede eliminar
// ejercicio4(15);// No existe