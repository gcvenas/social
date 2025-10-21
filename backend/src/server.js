import { app } from "./app.js";
import dotenv from "dotenv";

dotenv.config({path: '../../.env'});
app.use()


const PORT =  3000;
const URL = process.env.URL || "http://localhost:"
app.listen(PORT, () => {
  console.log(`Server running on localhost:5173`);
});
