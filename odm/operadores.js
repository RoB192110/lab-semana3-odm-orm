const { mongoose, connectMongo } = require("./odm");

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number,
  tags: [String],
  active: Boolean,
});

const Product = mongoose.model("Product", ProductSchema);

(async () => {
  await connectMongo();
  await Product.deleteMany({});

  // Datos base
  await Product.insertMany([
    { name: "Mouse", price: 15, stock: 10, tags: ["pc", "periferico"], active: true },
    { name: "Teclado", price: 25, stock: 0, tags: ["pc"], active: true },
    { name: "Monitor", price: 150, stock: 5, tags: ["pantalla"], active: false },
    { name: "Cable HDMI", price: 8, stock: 50, tags: ["cable"], active: true },
  ]);

  console.log("\n✅ Datos insertados\n");

  // ======= Operadores de comparación =======
  console.log("1) $eq (price == 25):");
  console.log(await Product.find({ price: { $eq: 25 } }).lean());

  console.log("\n2) $ne (active != true):");
  console.log(await Product.find({ active: { $ne: true } }).lean());

  console.log("\n3) $gt (price > 20):");
  console.log(await Product.find({ price: { $gt: 20 } }).lean());

  console.log("\n4) $gte (stock >= 10):");
  console.log(await Product.find({ stock: { $gte: 10 } }).lean());

  console.log("\n5) $lt (price < 10):");
  console.log(await Product.find({ price: { $lt: 10 } }).lean());

  console.log("\n6) $lte (stock <= 0):");
  console.log(await Product.find({ stock: { $lte: 0 } }).lean());

  // ======= $in / $nin =======
  console.log("\n7) $in (name in [Mouse, Monitor]):");
  console.log(await Product.find({ name: { $in: ["Mouse", "Monitor"] } }).lean());

  console.log("\n8) $nin (name NOT in [Mouse, Monitor]):");
  console.log(await Product.find({ name: { $nin: ["Mouse", "Monitor"] } }).lean());

  // ======= $regex / $exists =======
  console.log("\n9) $regex (name contiene 'ca' ignorando mayúsculas):");
  console.log(await Product.find({ name: { $regex: "ca", $options: "i" } }).lean());

  console.log("\n10) $exists (tags existe):");
  console.log(await Product.find({ tags: { $exists: true } }).lean());

  // ======= Updates =======
  console.log("\n11) Updates: $set / $inc / $push / $pull");

  await Product.updateOne({ name: "Mouse" }, { $set: { active: false } });  // $set
  await Product.updateOne({ name: "Monitor" }, { $inc: { stock: 2 } });    // $inc
  await Product.updateOne({ name: "Mouse" }, { $push: { tags: "oferta" } });// $push
  await Product.updateOne({ name: "Mouse" }, { $pull: { tags: "pc" } });   // $pull

  console.log(await Product.find().lean());

  // ======= Aggregation: $match / $group / $project / $sort / $limit =======
  console.log("\n12) Aggregation: $match (active == true)");
  console.log(await Product.aggregate([{ $match: { active: true } }]));

  console.log("\n13) Aggregation: $group (promedio price por active)");
  console.log(
    await Product.aggregate([
      { $group: { _id: "$active", avgPrice: { $avg: "$price" }, count: { $sum: 1 } } },
    ])
  );

  console.log("\n14) Aggregation: $project (solo name y price)");
  console.log(await Product.aggregate([{ $project: { _id: 0, name: 1, price: 1 } }]));

  console.log("\n15) Aggregation: $sort (price desc) + $limit (top 2)");
  console.log(await Product.aggregate([{ $sort: { price: -1 } }, { $limit: 2 }]));

  await mongoose.connection.close();
})();
