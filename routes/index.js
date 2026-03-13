var express = require("express");
const {
  getHome,
  getCreatePage,
  postCreateUser,
  getUpdateUser,
  postUpdateUser,
  getDeleteUser,
  postDeleteUser,
} = require("../controllers/home.controller");
var router = express.Router();

/* GET home page. */

router.get("/", getHome);
router.get("/create", getCreatePage);
router.get("/update/:id", getUpdateUser);

router.post("/create-user", postCreateUser);
router.post("/update-user/", postUpdateUser);
router.post("/delete-user/:id", getDeleteUser);
router.post("/delete-user", postDeleteUser);

module.exports = router;
