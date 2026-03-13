// connection is no longer used directly
const connection = require("../config/database");
const {
  getAllUser,
  createUser,
  getUserById,
  updateUserById,
  deleteUserById,
} = require("../services/CRUDService");

const getHome = async (req, res) => {
  let result = await getAllUser();
  console.log(result);
  res.render("home.ejs", { listUser: result });
};
const getCreatePage = (req, res) => {
  res.render("create.ejs");
};

const postCreateUser = async (req, res) => {
  let email = req.body.email;
  let name = req.body.name;
  let city = req.body.city;
  // console.log(email);
  // console.log(name);
  // console.log(city);
  if (!email || !name || !city) {
    return res.status(400).send("email, name and city are required");
  }

  const createdUser = await createUser(email, name, city);
  console.log(createdUser);

  res.send("create success");
};

const getUpdateUser = async (req, res) => {
  const userId = req.params.id;
  let getUserByID = await getUserById(userId);
  // let result = rows && rows.length > 0 ? rows[0] : {};
  res.render("update.ejs", { userEdit: getUserByID });
};

const postUpdateUser = async (req, res) => {
  let { name, email, city, userId } = req.body;

  let result = updateUserById(name, email, city, userId);

  res.redirect("/");
};

const getDeleteUser = async (req, res) => {
  let userId = req.params.id;
  let result = await getUserById(userId);
  // let result = rows && rows.length > 0 ? rows[0] : {};
  res.render("delete.ejs", { userDelete: result });
};

const postDeleteUser = async (req, res) => {
  let userId = req.body.id;
  let deleteUser = await deleteUserById(userId);
  res.redirect("/");
};

module.exports = {
  getHome,
  getCreatePage,
  postCreateUser,
  getUpdateUser,
  postUpdateUser,
  getDeleteUser,
  postDeleteUser,
};
