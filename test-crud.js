const { sequelize, Tablero, Lista, Tarjeta } = require("./models");

async function testCRUD() {
  try {

    console.log("Iniciando pruebas CRUD...");

    await sequelize.authenticate();
    console.log("Conectado a la base de datos");


    console.log("\n--- CREAR TARJETA ---");

    const lista = await Lista.findOne();

    const nuevaTarjeta = await Tarjeta.create({
      titulo: "Tarea de prueba",
      descripcion: "Creada desde test-crud",
      ListaId: lista.id
    });

    console.log("Tarjeta creada:", nuevaTarjeta.titulo);


    console.log("\n--- LEER TABLERO CON LISTAS Y TARJETAS ---");

    const tablero = await Tablero.findOne({
      include: {
        model: Lista,
        include: Tarjeta
      }
    });

    console.log(JSON.stringify(tablero.toJSON(), null, 2));


    console.log("\n--- ACTUALIZAR TARJETA ---");

    nuevaTarjeta.titulo = "Tarjeta actualizada";
    await nuevaTarjeta.save();

    console.log("Tarjeta actualizada");


    console.log("\n--- BORRAR TARJETA ---");

    await nuevaTarjeta.destroy();

    console.log("Tarjeta eliminada");



  } catch (error) {
    console.error("Error:", error);
  } finally {
    await sequelize.close();
  }
}

testCRUD();