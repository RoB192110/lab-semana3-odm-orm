const { fn, col } = require("sequelize");
const { connectPG, sequelize } = require("./db");
const { Author, Book } = require("./models");

(async () => {
  await connectPG();
  await sequelize.sync({ force: true });

  const a1 = await Author.create({ name: "Ana" });
  const a2 = await Author.create({ name: "Luis" });

  await Book.bulkCreate([
    { title: "Libro 1", year: 2020, AuthorId: a1.id },
    { title: "Libro 2", year: 2022, AuthorId: a1.id },
    { title: "Libro 3", year: 2022, AuthorId: a2.id },
  ]);

  // findAll / findOne / findByPk
  console.log("findAll:", (await Book.findAll()).map(b=>b.toJSON()));
  console.log("findOne:", (await Book.findOne({ where: { title: "Libro 2" } }))?.toJSON());
  console.log("findByPk:", (await Book.findByPk(1))?.toJSON());

  // where
  console.log("where year=2022:", (await Book.findAll({ where: { year: 2022 } })).map(b=>b.toJSON()));

  // columnas
  console.log("solo title/year:", (await Book.findAll({ attributes: ["title", "year"] })).map(b=>b.toJSON()));

  // order ASC/DESC
  console.log("order ASC:", (await Book.findAll({ order: [["year", "ASC"]] })).map(b=>b.toJSON()));
  console.log("order DESC:", (await Book.findAll({ order: [["year", "DESC"]] })).map(b=>b.toJSON()));

  // include
  const withAuthor = await Book.findAll({ include: Author });
  console.log("include Author:", withAuthor.map(b=>b.toJSON()));

  // group
  const grouped = await Book.findAll({
    attributes: ["year", [fn("COUNT", col("id")), "total"]],
    group: ["year"],
    order: [["year", "ASC"]],
    raw: true,
  });
  console.log("group by year:", grouped);

  await sequelize.close();
})();
