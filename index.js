import server from "./src/server.js";
import 'dotenv/config'

server.listen(process.env.PORT || 5050, () => { console.log("Server online on PORT: 5050")});