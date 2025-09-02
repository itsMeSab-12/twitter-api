
import app from "./app";
import * as dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT;
//JWT SECRET : "08c76a015ee5d72b2ab49cdaca77d220e9a7ad6528c4ac45877715ea8e68b90c"
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})