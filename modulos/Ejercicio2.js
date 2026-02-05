//Ejercicio 2: Publicaciones con y sin comentarios

//Creo una funcion que obtiene todas las publicaciones (posts) de un usuario y sus comentarios (comments) si los tiene
const obtenerPublicaciones = async () => {
    //Una peticion GET a post
    let respuesta = await fetch ('http://localhost:3000/posts');
    //Se pasa a json
    let publicaciones = await respuesta.json();
    //Devuelvo las publicaciones
    return publicaciones;
};

//Una funcion que obtiene todos los comentarios (comments)
const obtenerComentarios = async () => {
    //Una peticion GET a comments
    let respuesta = await fetch ('http://localhost:3000/comments');
    //Se pasa a json
    let comentarios = await respuesta.json();
    //Se retortna los comentarios
    return comentarios;
};

//Aqui creo la funcion principal del ejercicio2 
export const ejercicio2 = async () => {
    //Traigo las publicaciones y comentarios
    let publicaciones = await obtenerPublicaciones();
    let comentarios = await obtenerComentarios();

    //Listado final con un array vacio de publicaciones con comentarios
    let resultado = [];

    //Con ciclo for recorro cada publicacion
    for (let publicacion of publicaciones){
        //Esto cuenta, cuantos comentarios tiene esta publicacion
        let numeroComentarios = 0;

        //Ahora reviso o recorro cada comentario
        for (let comentario of comentarios){
            //Si el postId coincide con el id de la publicacion
            if (comentario.postId === publicacion.id){
                //Aumento el contador de comentarios
                numeroComentarios++;
            }
        }

        //Determino el estado segun si tiene comentarios o no
        let estado = numeroComentarios > 0 ? 'Con comentarios' : 'Sin comentarios';

        //Agrego la publicacion con su resultado final al array resultado
        resultado.push({
            titulo: publicacion.title,
            numeroComentarios: numeroComentarios,
            estado: estado
        });
    }

    //Muestro el resultado final en consola
    console.log(resultado);
};

//Ejecuto la funcion principal del ejercicio2
// ejercicio2();

