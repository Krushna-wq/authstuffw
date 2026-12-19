import express, { type Express } from "express";

const app: Express = express();

app.use(express.json());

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

export default app;