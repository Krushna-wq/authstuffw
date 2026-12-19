import type { Request, Response } from "express";
import { randomBytes } from "node:crypto"
import { signupPayloadModel } from "./models.js"
import { eq } from "drizzle-orm";
import { error } from "node:console";
import { db } from "../../db/index.js";
import { userTable } from "../../db/schema.js";


class AuthenticationController {
    public async handleSignup(req: Request, res: Response) {
        const validationResult = await signupPayloadModel.safeParseAsync(req.body)

        if (validationResult.error) return res.status(400).json({ message: 'body validation failed', error: validationResult.error });
        const { firstName, lastName, email, password } = validationResult.data
        const userEmailResult = await db.select().from(userTable).where(eq(userTable.email, email))  // result in array 

        if (userEmailResult.length > 0) return res.status(400).json({ error: 'duplicate entry', message: `user with this email ${email} already exist` })

        const salt = randomBytes(32).toString('hex')
    }
}

export default AuthenticationController