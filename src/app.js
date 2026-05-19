const fastify = require("fastify")({ logger: true });

fastify.get("/health", async () => {
  return { status: "Empire Backend Live" };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: "0.0.0.0" });
    console.log("Empire backend running...");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();
