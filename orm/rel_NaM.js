const { connectPG, sequelize } = require("./db");
const { Student, Course } = require("./models");

(async () => {
  await connectPG();
  await sequelize.sync({ force: true });

  const s = await Student.create({ name: "Robinson" });
  const c1 = await Course.create({ name: "BD2" });
  const c2 = await Course.create({ name: "Desarrollo II" });

  await s.addCourses([c1, c2]);

  const result = await Student.findByPk(s.id, { include: Course });

  console.log("✅ N:M Estudiante con Courses (include):");
  console.log(JSON.stringify(result, null, 2));

  await sequelize.close();
})();
