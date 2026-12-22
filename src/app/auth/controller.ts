
import type { Request, Response } from "express";
import { createHmac, randomBytes } from "node:crypto";
import { signinPayloadModel, signupPayloadModel } from "./models.js";
import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { userTable } from "../../db/schema.js";
import { generateUserToken, UserTokenPayload } from "./token.js";
import { email } from "zod";

class AuthenticationController {
    public async handleSignup(req: Request, res: Response) {
        const validationResult = await signupPayloadModel.safeParseAsync(req.body);

        if (validationResult.error) {
            return res.status(400).json({
                message: "body validation failed",
                error: validationResult.error.issues
            });
        }

        const { firstName, lastName, email, password } = validationResult.data;

        if (typeof firstName !== "string" || typeof lastName !== "string") {
            return res.status(400).json({
                message: "firstName and lastName are required"
            });
        }

        const userEmailResult = await db
            .select()
            .from(userTable)
            .where(eq(userTable.email, email));

        if (userEmailResult.length > 0) {
            return res.status(400).json({
                error: "duplicate entry",
                message: `user with this email ${email} already exists`
            });
        }

        const salt = randomBytes(32).toString("hex");

        const hash = createHmac("sha256", salt)
            .update(password)
            .digest("hex");

        const result = await db.insert(userTable).values({
            firstName,
            lastName,
            email,
            password: hash,
            salt
        }).returning({ id: userTable.id });

        return res.status(201).json({
            message: "user has been created successfully",
            data: { id: result[0]?.id }
        });
    }
    public async handleSignin(req: Request, res: Response){
        const validationResult = await signinPayloadModel.safeParseAsync(req.body)

           if (validationResult.error) {
            return res.status(400).json({
                message: "body validation failed",
                error: validationResult.error.issues
            });
        }

        const { email, password } = validationResult.data

        const [userSelect] = await db.select().from(userTable).where(eq(userTable.email, email)) //

        if(!userSelect) return res.status(404).json({message: `user with email ${email} doest not exist`})

        const salt = userSelect.salt!
        const hash = createHmac('sha256', salt).update(password).digest('hex');

        if(userSelect.password !== hash) return res.status(400).json({ message: `email or password is incorrect`})
            
         const token = generateUserToken({id: userSelect.id})
         return res.json({message: `signin Success`, data: {token}})

                    



    }
    public async handleProfile(req: Request, res: Response){
        //@ts-ignore
        const { id } = req.user! as UserTokenPayload

       const [userResult] = await db.select().from(userTable).where(eq(userTable.id, id))
       return res.json({
        firstNamme: userResult?.firstName,
        lastName: userResult?.lastName,
        email: userResult?.email,
       })
    }
}

export default AuthenticationController;
