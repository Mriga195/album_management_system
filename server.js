const mongoose = require("mongoose");
require("dotenv").config();

const DB = process.env.DB_URI.replace("<db_password>", process.env.DB_PASSWORD);

mongoose.connect(DB).then((con) => {
  console.log("DB connected successfully");
});

const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`server is running at port ${PORT}`);
});
