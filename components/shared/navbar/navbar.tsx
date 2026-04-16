import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Show,
  SignIn,
  SignInButton,
  SignOutButton,
  UserButton,
} from "@clerk/nextjs";
import { BellRing, LogIn, Search } from "lucide-react";

export const Navbar = () => {
  return (
    <div className="flex justify-between p-4 border-b bg-white h-16">
      <SidebarTrigger />
      <div className="flex gap-4 items-center">
        <div className="flex w-full  max-w-sm items-center border-gray-300 rounded-lg px-2.5 py-0.5">
          <Search className="w-full border-0" />
          <Input
            type="search"
            placeholder="Buscar..."
            className="w-full border-0"
          />
        </div>

        <Button variant="outline">
          <BellRing />
        </Button>
        <Show when="signed-out">
          <SignInButton>
            <Button>
              <LogIn />
              Iniciar Sesión
            </Button>
          </SignInButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </div>
    </div>
  );
};
