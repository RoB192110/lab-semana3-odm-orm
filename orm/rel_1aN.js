const { connectPG, sequelize } = require("./db");
const { Author, Book } = require("./models");

(async () => {
  await connectPG();
  await sequelize.sync({ force: true });

  const a = await Author.create({ name: "Gabriel" });
  await Book.bulkCreate([
    { title: "Libro A", year: 2020, AuthorId: a.id },
    { title: "Libro B", year: 2022, AuthorId: a.id },
  ]);

  const result = await Author.findByPk(a.id, { include: Book });

  console.log("✅ 1:N Autor con Books (include):");
  console.log(JSON.stringify(result, null, 2));

  await sequelize.close();
})();
