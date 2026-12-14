import express from "express";

import { addSubmission } from "../../controllers/submissionController";
import { vaidate } from "../../validators/createSubmissionValidator";
import { createSubmissionZodSchema } from "../../DTOs/CreateSubmissionDTO";

const submissionRouter = express.Router();

submissionRouter.post("/", vaidate(createSubmissionZodSchema), addSubmission);

export default submissionRouter;
