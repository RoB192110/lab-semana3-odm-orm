const { Op } = require("sequelize");
const { connectPG, sequelize } = require("./db");
const { Author, Book } = require("./models");

(async () => {
  await connectPG();
  await sequelize.sync({ force: true });

  const a = await Author.create({ name: "Autor X" });
  await Book.bulkCreate([
    { title: "Node Básico", year: 2019, AuthorId: a.id },
    { title: "Node Pro", year: 2022, AuthorId: a.id },
    { title: "SQL Pro", year: 2023, AuthorId: a.id },
  ]);

  console.log("Op.eq:", (await Book.findAll({ where: { year: { [Op.eq]: 2022 } } })).map(b=>b.toJSON()));
  console.log("Op.ne:", (await Book.findAll({ where: { year: { [Op.ne]: 2022 } } })).map(b=>b.toJSON()));
  console.log("Op.gt:", (await Book.findAll({ where: { year: { [Op.gt]: 2021 } } })).map(b=>b.toJSON()));
  console.log("Op.gte:", (await Book.findAll({ where: { year: { [Op.gte]: 2022 } } })).map(b=>b.toJSON()));
  console.log("Op.lt:", (await Book.findAll({ where: { year: { [Op.lt]: 2022 } } })).map(b=>b.toJSON()));
  console.log("Op.lte:", (await Book.findAll({ where: { year: { [Op.lte]: 2022 } } })).map(b=>b.toJSON()));
  console.log("Op.in:", (await Book.findAll({ where: { year: { [Op.in]: [2019, 2023] } } })).map(b=>b.toJSON()));
  console.log("Op.notIn:", (await Book.findAll({ where: { year: { [Op.notIn]: [2019] } } })).map(b=>b.toJSON()));
  console.log("Op.like:", (await Book.findAll({ where: { title: { [Op.like]: "%Node%" } } })).map(b=>b.toJSON()));
  console.log("Op.between:", (await Book.findAll({ where: { year: { [Op.between]: [2020, 2023] } } })).map(b=>b.toJSON()));

  await sequelize.close();
})();
