import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 5000;

const bootstrap = async (): Promise<void> => {
  try {
    const server = app.listen(PORT, () => {
      console.log(`CampusMart server running on port ${PORT}`);
    });

    server.on("error", (error) => {
      console.error("Server startup failed:", error);
      process.exit(1);
    });
  } catch (error) {
    console.error("failed to start server:", error);
    process.exit(1);
  }
};

void bootstrap();
