"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";

const TestingTRPCClient = () => {
  const trpc = useTRPC();
  const { data } = useQuery(trpc.hello.queryOptions({ text: "Lucia Slut" }));

  console.log(data);

  return (
    <div>
      <h2 className="text-primary text-xl font-semibold">
        Testing TRPC Client
      </h2>
      <p>{data?.greeting}</p>
    </div>
  );
};

export default TestingTRPCClient;
