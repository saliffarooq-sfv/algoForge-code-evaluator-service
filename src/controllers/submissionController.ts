import type { Request, Response } from "express";

import type { CreateSubmissionDTO } from "../DTOs/CreateSubmissionDTO";

export function addSubmission(req: Request, res: Response) {
  const submissionDto = req.body as CreateSubmissionDTO;

  return res.status(201).json({
    sucess: true,
    error: {},
    message: "Sucessfuly collected the submission",
    data: submissionDto,
  });
}
