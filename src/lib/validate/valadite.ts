import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
import { AppError } from "../error/error";

export function validate(schema: ZodType) {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            const errors: string[] = result.error.issues.map((issue) => {
                const field = issue.path.join('.');
                return field ? `${field}: ${issue.message}` : issue.message;
            });
            throw new AppError(errors.join(' - '), 400);
        }

        req.body = result.data;
        next();
    };
}