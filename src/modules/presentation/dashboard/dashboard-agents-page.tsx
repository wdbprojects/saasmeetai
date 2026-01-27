import { Suspense } from "react";
import GetAgents from "@/modules/components/dashboard/get-agents";
import LoadingState from "@/modules/components/dashboard/loading-state";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import ErrorState from "@/modules/components/dashboard/error-state";

const DashboardAgentsPage = () => {
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(trpc.agents.getMany.queryOptions());

  return (
    <div>
      <h2 className="text-primary text-2xl font-semibold">Agents</h2>
      <p>Dashboard Agents Page</p>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Suspense
          fallback={
            <LoadingState
              title="Loading Agents"
              description="This may take a few seconds"
            />
          }
        >
          <ErrorBoundary
            fallback={
              <ErrorState
                title="Error!"
                description="Can't access the agents, try again2"
              />
            }
          >
            <GetAgents />
          </ErrorBoundary>
        </Suspense>
      </HydrationBoundary>
    </div>
  );
};

export default DashboardAgentsPage;
