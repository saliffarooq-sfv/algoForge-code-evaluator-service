import express from "express";

import serverConfig from "./config/serverConfig";
import apirouter from "./routes";

const app = express();

console.log(serverConfig);

app.use("/api", apirouter);

app.listen(serverConfig.PORT, () =>{
  console.log(`Server started at Port ${serverConfig.PORT}`);

});
