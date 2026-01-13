const { connectPG, sequelize } = require("./db");
const { User, Profile } = require("./models");

(async () => {
  await connectPG();
  await sequelize.sync({ force: true });

  const u = await User.create({ name: "Robinson" });
  await Profile.create({ bio: "Perfil de Robinson", UserId: u.id });

  const result = await User.findByPk(u.id, { include: Profile });

  console.log("✅ 1:1 Usuario con Profile (include):");
  console.log(JSON.stringify(result, null, 2));

  await sequelize.close();
})();
