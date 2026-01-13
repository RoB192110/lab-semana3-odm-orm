const { mongoose, connectMongo } = require("./odm");

const BookSchema = new mongoose.Schema({
  title: String,
  year: Number,
});

const AuthorSchema = new mongoose.Schema({
  name: String,
  books: [BookSchema], // 1:N embebido
});

const Author = mongoose.model("Author", AuthorSchema);

(async () => {
  await connectMongo();
  await Author.deleteMany({});

  const author = await Author.create({
    name: "Gabriel",
    books: [
      { title: "Libro A", year: 2020 },
      { title: "Libro B", year: 2022 },
    ],
  });

  const result = await Author.findById(author._id);
  console.log("📌 1:N Autor con Libros (embebidos):");
  console.log(JSON.stringify(result, null, 2));

  await mongoose.connection.close();
})();
