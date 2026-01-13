const { DataTypes } = require("sequelize");
const { sequelize } = require("./db");

// 1:1
const User = sequelize.define("User", {
  name: { type: DataTypes.STRING, allowNull: false },
});
const Profile = sequelize.define("Profile", {
  bio: { type: DataTypes.STRING, allowNull: false },
});

// 1:N
const Author = sequelize.define("Author", {
  name: { type: DataTypes.STRING, allowNull: false },
});
const Book = sequelize.define("Book", {
  title: { type: DataTypes.STRING, allowNull: false },
  year: { type: DataTypes.INTEGER, allowNull: false },
});

// N:M
const Student = sequelize.define("Student", {
  name: { type: DataTypes.STRING, allowNull: false },
});
const Course = sequelize.define("Course", {
  name: { type: DataTypes.STRING, allowNull: false },
});

// ✅ RELACIONES 
User.hasOne(Profile);                 // 1:1 hasOne
Profile.belongsTo(User);

Author.hasMany(Book);                 // 1:N hasMany
Book.belongsTo(Author);

Student.belongsToMany(Course, { through: "StudentCourses" }); // N:M belongsToMany
Course.belongsToMany(Student, { through: "StudentCourses" });

module.exports = { sequelize, User, Profile, Author, Book, Student, Course };
