require("dotenv").config();
const express = require("express");
const configViewEngine = require("./config/viewEngine");

const app = express();
const port = process.env.PORT;
const hostname = process.env.HOST_NAME;
const webRoute = require("./routes/index.js");

configViewEngine(app);

app.use(express.json()); // dùng để parse (chuyển) dữ liệu JSON từ request body thành object trong req.body
app.use(express.urlencoded({ extended: true })); // dùng để parse dữ liệu gửi từ form HTML (application/x-www-form-urlencoded)

app.use("/", webRoute);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
