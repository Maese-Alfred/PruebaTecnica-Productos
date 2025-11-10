import sequelize  from "./database.js";

(async () => {
  try {
    const [results] = await sequelize.query("SHOW TABLES;");
    console.log("Tablas en la base de datos:", results);
  } catch (err) {
    console.error("Error al listar tablas:", err);
  } finally {
    await sequelize.close();
  }
})();