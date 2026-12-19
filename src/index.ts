import { createServer } from "node:http";
import app from "./app/index.js";

const PORT = 4040;

const server = createServer(app);

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});