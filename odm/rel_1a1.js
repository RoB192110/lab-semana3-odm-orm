const { mongoose, connectMongo } = require("./odm");

const ProfileSchema = new mongoose.Schema({
  bio: String,
  phone: String,
});

const UserSchema = new mongoose.Schema({
  name: String,
  profile: { type: mongoose.Schema.Types.ObjectId, ref: "Profile" },
});

const Profile = mongoose.model("Profile", ProfileSchema);
const User = mongoose.model("User", UserSchema);

(async () => {
  await connectMongo();

  await User.deleteMany({});
  await Profile.deleteMany({});

  const profile = await Profile.create({ bio: "Perfil de Robinson", phone: "0999999999" });
  const user = await User.create({ name: "Robinson", profile: profile._id });

  const result = await User.findById(user._id).populate("profile");
  console.log("📌 1:1 Usuario con Perfil (populate):");
  console.log(JSON.stringify(result, null, 2));

  await mongoose.connection.close();
})();
