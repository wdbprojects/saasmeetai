"use client";

import { useEffect, useState } from "react";
import DashboardCommand from "@/modules/components/misc/dashboard-command";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const SearchDialog = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((open) => {
          return !open;
        });
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <div className="flex w-full flex-col gap-4">
      <Button
        variant="secondary"
        className="flex w-full cursor-text items-center justify-start gap-2"
        size="lg"
        onClick={() => {
          setOpen(true);
        }}
      >
        <Search className="text-muted-foreground size-3.5" />
        <span className="text-muted-foreground text-xs">
          Search meetings...
        </span>
        <kbd className="text-muted-foreground bg-muted pointer-events-none ml-auto inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium select-none">
          <span>&#8984;</span>K
        </kbd>
      </Button>
      <DashboardCommand open={open} setOpen={setOpen} />
    </div>
  );
};

export default SearchDialog;
