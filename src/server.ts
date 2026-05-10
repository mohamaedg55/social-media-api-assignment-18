import app from "./app";
import { connectRedis } from "./config/redis";

// NEW: Server Port
const PORT: number = 3000;

// NEW: Run Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

connectRedis();