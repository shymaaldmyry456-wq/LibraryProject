import mongoose from "mongoose";
import express   from "express";
import bookRoutes from "./src/routes/bookRoutes.js";

const app=express();
app.use(express.json());


mongoose.connect("mongodb://localhost:27017/libraryDB").then(()=>console.log("mongodb connected")
).catch(err=> console.log(err)
);

app.use("/api/books",bookRoutes);//ربط routes


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`The server is running on port ${PORT}`);
});