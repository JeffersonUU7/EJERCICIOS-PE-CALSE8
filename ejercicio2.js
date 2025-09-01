// Crear el objeto perfilUsuario con tres objetos anidados
const perfilUsuario = {
    informacionPersonal: {
        nombre: "Ana Torres",
        edad: 28,
        email: "ana.torres@email.com"
    },
    preferencias: {
        idioma: "español",
        notificaciones: true,
        tema: "oscuro",
        innecesaria: "valor"
    },
    estadisticasUso: {
        fechaRegistro: "2025-07-10",
        ultimoAcceso: "2025-08-30",
        numeroSesiones: 120
    }
};

console.log("Información personal:", perfilUsuario.informacionPersonal);
console.log("Preferencias:", perfilUsuario.preferencias);
console.log("Estadísticas de uso:", perfilUsuario.estadisticasUso);

// Cambiar el idioma de "español" a "inglés"
perfilUsuario.preferencias.idioma = "inglés";

perfilUsuario.estadisticasUso.ultimoAcceso = new Date().toISOString().split('T')[0];

// Eliminar una preferencia innecesaria
delete perfilUsuario.preferencias.innecesaria;

// Extraer el email y el idioma en variables separadas
const { email } = perfilUsuario.informacionPersonal;
const { idioma } = perfilUsuario.preferencias;

// Mostrar el perfil completo
console.log("Perfil actualizado:", perfilUsuario);