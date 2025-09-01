const estudiante ={
nombre: "eli",
apellido: "perez",
edad: "18",
direccion:{
    pais:"El Salvador",
    calle:"La Presita",
    numCasa:223
}
}

//Acceso al objeto
console.log(estudiante);
console.log(estudiante.direccion);

console.log(estudiante["direccion"]);

//agregamos propiedades al objeto

estudiante.colorOjos="marron";
console.log(estudiante);

//agregar una nueva propiedad al objeto anidado
estudiante.direccion.codigoPostal=503;
console.log(estudiante["direccion"]);

//modificar una propiedad del objeto anidado
estudiante.direccion.numCasa=20;
console.log(estudiante.direccion);



//eliminar una propiedad del objeto anidado
delete estudiante.direccion.numCasa;
console.log(estudiante.direccion);
