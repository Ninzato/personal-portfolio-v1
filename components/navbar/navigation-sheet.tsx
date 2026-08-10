"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { IconMenu2 } from "@tabler/icons-react";
import { ThemeToggle } from "../theme-toggle";
import { NavMenu } from "./nav-menu";

export const NavigationSheet = () => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full" aria-label="Open menu">
          <IconMenu2 size={20} aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent className="pt-3 px-6">
        <div className="flex items-center justify-between">
          <SheetTitle className="text-lg font-semibold">Menu</SheetTitle>
          <ThemeToggle />
        </div>
        <SheetDescription className="sr-only">
          Navigate to sections of the portfolio.
        </SheetDescription>
        <NavMenu
          orientation="vertical"
          className="mt-12"
          onItemClick={() => setOpen(false)}
        />
      </SheetContent>
    </Sheet>
  );
};
