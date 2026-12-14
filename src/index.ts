import express from "express";
import bodyParser from "body-parser";

import serverAdapter from "./config/bullBoardConfig";
import serverConfig from "./config/serverConfig";
import apirouter from "./routes";

const app = express();

console.log(serverConfig);

app.use(bodyParser.json())
app.use(bodyParser.urlencoded())
app.use(bodyParser.text())

app.use("/api", apirouter);
app.use("/ui", serverAdapter.getRouter());

app.listen(serverConfig.PORT, () => {
  console.log(`Server started at Port ${serverConfig.PORT}`);
});
