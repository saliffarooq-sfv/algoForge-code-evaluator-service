import { success, ZodType } from "zod";
import { NextFunction, Request, Response } from "express";

export const vaidate = (schema: ZodType<any>) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        schema.parse({
            ...req.body
        })
        next();
    } catch (error) {
        console.log(error);
        return res.status(400).json({
            success: false,
            message: "Invalid Request Payload",
            data: {},
            error: error

        })
    }
};