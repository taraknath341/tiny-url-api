// (c) 2026 Taraknath Karan

const { error_handle_middleware } = require("./middleware.js");
const { MongoClient } = require("mongodb");
const router = require("./routes.js");
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use("/", router);
app.use(error_handle_middleware);

app.listen(process.env.PORT, async err => {
   if (err) {
      console.log(err);
      return;
   }
   console.log(`Server running on port ${process.env.PORT}`);
   const mongo = await MongoClient.connect(process.env.MONGODB_URL);
   console.log("Mongodb Connect Success");
   app.locals.db_collection = mongo.db("mydb").collection("tiny-url");
});