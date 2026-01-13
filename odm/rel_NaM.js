const { mongoose, connectMongo } = require("./odm");

const CourseSchema = new mongoose.Schema({ name: String });
const StudentSchema = new mongoose.Schema({
  name: String,
  courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
});

const Course = mongoose.model("Course", CourseSchema);
const Student = mongoose.model("Student", StudentSchema);

(async () => {
  await connectMongo();
  await Student.deleteMany({});
  await Course.deleteMany({});

  const c1 = await Course.create({ name: "BD2" });
  const c2 = await Course.create({ name: "Desarrollo II" });

  const s1 = await Student.create({ name: "Robinson", courses: [c1._id, c2._id] });

  const result = await Student.findById(s1._id).populate("courses");
  console.log("📌 N:M Estudiante con Cursos (populate):");
  console.log(JSON.stringify(result, null, 2));

  await mongoose.connection.close();
})();
