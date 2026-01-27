import { db } from "@/drizzle/db";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import { agent } from "@/drizzle/schemas/agent-schema";
// import { TRPCError } from "@trpc/server";

export const agentsRouter = createTRPCRouter({
  getMany: baseProcedure.query(async () => {
    const data = await db.select().from(agent);
    await new Promise((resolve) => setTimeout(resolve, 5000));
    // throw new TRPCError({ code: "BAD_REQUEST", message: "Bad request" });
    return data;
  }),
});
