const { sequelize, Usuario, Tablero, Lista, Tarjeta } = require("./models");

async function seed() {

  await sequelize.sync({ force: true });

  console.log("Base de datos creada");

  const usuario1 = await Usuario.create({
    nombre: "Juan",
    email: "juan@email.com",
  });

  const usuario2 = await Usuario.create({
    nombre: "Maria",
    email: "maria@email.com",
  });

  const tablero1 = await Tablero.create({
    titulo: "Proyecto Web",
    UsuarioId: usuario1.id,
  });

  const tablero2 = await Tablero.create({
    titulo: "Proyecto App",
    UsuarioId: usuario1.id,
  });

  const tablero3 = await Tablero.create({
    titulo: "Proyecto Personal",
    UsuarioId: usuario2.id,
  });

  const lista1 = await Lista.create({
    titulo: "Pendiente",
    TableroId: tablero1.id,
  });

  const lista2 = await Lista.create({
    titulo: "En progreso",
    TableroId: tablero1.id,
  });

  await Tarjeta.create({
    titulo: "Crear login",
    descripcion: "Diseñar formulario",
    ListaId: lista1.id,
  });

  await Tarjeta.create({
    titulo: "Crear dashboard",
    descripcion: "Diseñar vista principal",
    ListaId: lista2.id,
  });

  console.log("Datos de prueba creados");

  process.exit();
}

seed();