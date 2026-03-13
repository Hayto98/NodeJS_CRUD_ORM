const connection = require("../config/database");
const getAllUser = async () => {
  let users = [];
  users = await db.Users.findAll({
    raw: true,
  });
  // const [rows, fields] = await connection.execute("SELECT * FROM Users");
  return users;
};

const db = require("../config/models");

const createUser = async (email, name, city) => {
  return await db.Users.create({
    email: email,
    name: name,
    city: city,
  });
};

// const createUser = async (email, name, city) => {
//   return await connection.execute(
//     `INSERT INTO Users (email, name, city) VALUES (?, ?, ?)`,
//     [email, name, city],
//   );
// };

const getUserById = async (userId) => {
  // return await connection.execute(`SELECT * FROM Users WHERE id = (?)`, [
  //   userId,
  // ]);
  return await db.Users.findOne({
    where: {
      id: userId,
    },
  });
};

const updateUserById = async (name, email, city, userId) => {
  // return await connection.execute(
  //   `UPDATE Users SET email = ? , name = ? , city = ? WHERE id = ?`,
  //   [email, name, city, userId],
  // );
  return await db.Users.update(
    { email: email, name: name, city: city },
    {
      where: {
        id: userId,
      },
    },
  );
};

const deleteUserById = async (userId) => {
  // return await connection.execute(`DELETE FROM Users WHERE id = ? `, [userId]);
  return await db.Users.destroy({
    where: {
      id: userId,
    },
  });
};

module.exports = {
  getAllUser,
  createUser,
  getUserById,
  updateUserById,
  deleteUserById,
};
