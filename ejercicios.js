// Crear el objeto producto
const producto = {
    detalles: {
        nombre: "Auriculares Bluetooth",
        precio: 1200,
        categoria: "Audio"
    },
    inventario: {
        stock: 30,
        proveedor: "Alexx",
        ubicacion: "Almacén 3"
    },
    historial: {
        fechaIngreso: "2025-08-15",
        ultimaVenta: "2025-08-30",
        ventasTotales: 150
    }
};


console.log("Detalles:", producto.detalles);


producto.inventario.stock += 50;


producto.detalles.categoria = "Electrónica";


const { nombre, precio } = producto.detalles;


console.log("Producto actualizado:", producto);