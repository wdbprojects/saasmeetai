import { caller } from "@/trpc/server";

const TestingTRPCServer = async () => {
  const data = await caller.hello({ text: "Nata Slut" });

  return (
    <div>
      <h2 className="text-primary text-xl font-semibold">
        Testing TRPC Server
      </h2>
      <p>{data.greeting}</p>
    </div>
  );
};

export default TestingTRPCServer;
