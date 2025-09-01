// Crear el objeto libro
const libro = {
    informacion: {
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        genero: "Novela"
    },
    disponibilidad: {
        copias: 10,
        prestados: 3,
        ubicacion: "Estante A3"
    },
    registro: {
        fechaPublicacion: "1967-05-30",
        fechaIngreso: "2025-06-15",
        ultimaRevision: "2025-08-01"
    }
};

// Mostrar la información del autor
console.log("Autor:", libro.informacion.autor);

const ejemplaresDisponibles = libro.disponibilidad.copias - libro.disponibilidad.prestados;
console.log("Ejemplares disponibles:", ejemplaresDisponibles);

libro.registro.ultimaRevision = new Date().toISOString().split('T')[0];


libro.informacion.genero = "Realismo mágico";

const { titulo } = libro.informacion;
const { ubicacion } = libro.disponibilidad;

// Mostrar el objeto actualizado
console.log("Libro actualizado:", libro);