import express, { type Express } from "express";
import { authRouter } from "./auth/routes.js";
import { authenticationMiddleware } from "./middleware/middleware.js";

const app: Express = express();

app.use(express.json());
app.use(authenticationMiddleware())

app.get("/", async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            message: "Hello from Auth Stuff!"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
});

app.use('/auth', authRouter);

export default app;