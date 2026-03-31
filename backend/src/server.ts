import app from "./app";
import { env } from "./config/env";
import { initializeDatabase } from "./database/init";
import { seedSuperAdmin } from "./database/seed";

const startServer = async () => {
  try {
    
    await initializeDatabase();
    await seedSuperAdmin();
    app.listen(env.PORT, () => {
      console.log(`Server running on ${env.PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start", error);
  }
};

startServer();