// DATOS PERSONALES DEL CLIENTE
let nombreCliente = "Adrián Felipe Bejarano".toUpperCase();
let ciudadCliente = "Caicedonia Valle".toUpperCase();
let rappiPrime = true;

console.log("=".repeat(50));
console.log("🛵 INFORMACIÓN DEL CLIENTE");
console.log("=".repeat(50));
console.log(`👤 Cliente : ${nombreCliente}`);
console.log(`📍 Ciudad  : ${ciudadCliente}`);
console.log(`⭐ Prime   : ${rappiPrime ? "Sí" : "No"}`);

console.log("\n🎉 ¡Gracias por usar Rappi!");

let productos = ["Hamburguesa", "Papas", "Gaseosa"];

// LISTA DE PRODUCTOS
console.log("\n" + "=".repeat(50));
console.log("🍔 PRODUCTOS DEL PEDIDO");
console.log("=".repeat(50));

productos.forEach((producto, index) => {
    console.log(`${index + 1}. ${producto}`);
});

console.log("\n📌 Primer producto:");
console.log(`➡️ ${productos[0]}`);

// AGREGAR PRODUCTO
productos.push("Postre");

console.log("\n➕ Producto agregado (Postre):");
productos.forEach((producto, index) => {
    console.log(`${index + 1}. ${producto}`);
});

// ELIMINAR PRODUCTO
productos.pop();

console.log("\n➖ Producto eliminado:");
productos.forEach((producto, index) => {
    console.log(`${index + 1}. ${producto}`);
});

console.log(`\n📦 Total de productos: ${productos.length}`);

// CREAR PEDIDO
const pedido = {
    nombre: nombreCliente,
    ciudad: ciudadCliente,
    productos,
    estado: "En preparación"
};

console.log("\n" + "=".repeat(50));
console.log("📋 RESUMEN DEL PEDIDO");
console.log("=".repeat(50));
console.log(`👤 Cliente : ${pedido.nombre}`);
console.log(`📍 Ciudad  : ${pedido.ciudad}`);
console.log(`🚚 Estado  : ${pedido.estado}`);
console.log(`🍟 Productos: ${pedido.productos.join(", ")}`);

// ACTUALIZAR ESTADO
pedido.estado = "En camino";

console.log("\n🚗 Estado actualizado:");
console.log(`Estado actual: ${pedido.estado}`);

// ACCEDER AL PRIMER PRODUCTO
console.log("\n🥇 Primer producto desde el objeto:");
console.log(pedido.productos[0]);

// CÁLCULOS DEL PEDIDO
let subtotal = "20000";
let valorDomicilio = 5000;
const porcentajePropina = 0.10;

let subtotalMasPropina =
    Number(subtotal) + Number(subtotal) * porcentajePropina;

let total = subtotalMasPropina + valorDomicilio;

console.log("\n" + "=".repeat(50));
console.log("💰 RESUMEN DE PAGO");
console.log("=".repeat(50));
console.log(`Subtotal       : $${subtotal}`);
console.log(`Propina (10%)  : $${Number(subtotal) * porcentajePropina}`);
console.log(`Domicilio      : $${valorDomicilio}`);
console.log("------------------------------");
console.log(`TOTAL A PAGAR  : $${total}`);

console.log("\n✅ Pedido procesado correctamente.");