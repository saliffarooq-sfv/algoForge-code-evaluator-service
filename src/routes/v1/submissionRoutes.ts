import express from "express";

import { addSubmission } from "../../controllers/submissionController";
import { createSubmissionZodSchema } from "../../DTOs/CreateSubmissionDTO";
import { vaidate } from "../../validators/zodValidator";

const submissionRouter = express.Router();

submissionRouter.post("/", vaidate(createSubmissionZodSchema), addSubmission);

export default submissionRouter;
