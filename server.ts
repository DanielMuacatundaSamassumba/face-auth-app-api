import express from "express"
import cors from "cors"
import { authRoutes } from "./routes/routes"
const  app = express()
app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);

app.listen(3001, () => {
  console.log("the server is running on port 3000");
});