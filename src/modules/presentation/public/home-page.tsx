import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import TestingTRPCClient from "@/modules/components/home/testing-trpc-client";
import TestingTRPCServer from "@/modules/components/home/testing-trpc-server";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="p-4">
      <h1>Welcome love and abundance</h1>
      <Button>Testing ShadCN</Button>
      <Button variant="outline" size="sm">
        <Link href={routes.about}>About Us</Link>
      </Button>
      <Button variant="outline" size="sm">
        <Link href={routes.dashboard}>Dashboard</Link>
      </Button>
      <hr className="my-4" />
      <div className="grid grid-cols-2 gap-4 p-2">
        <TestingTRPCServer />
        <TestingTRPCClient />
      </div>
    </div>
  );
};

export default HomePage;
