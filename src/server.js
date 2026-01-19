import  express  from "express"
import { router as movieRouter  }  from "./routes/movieRoutes.js"


const server = express();
server.use(express.json());
server.use("/movies", movieRouter);

export default server
