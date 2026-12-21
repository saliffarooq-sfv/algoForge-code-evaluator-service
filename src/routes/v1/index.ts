import express from "express";

import { pingCheck } from "../../controllers/pingController";
import submissionRouter from "./submissionRoutes";

const v1router = express.Router();

v1router.get("/ping", pingCheck);
v1router.use("/submission", submissionRouter);

export default v1router;
