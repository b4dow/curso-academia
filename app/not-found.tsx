import { Button } from "@/components/ui/button";
import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background text-foreground">
      <span className="text-[8rem] font-black leading-none tracking-tighter select-none ">
        404
      </span>
      <p className="font-medium mt-2 tracking-widest  opacity-60">
        Página no encontrada
      </p>
      <Button asChild>
        <Link href="/" className="mt-4">
          Volver al inicio
        </Link>
      </Button>
    </div>
  );
};

export default NotFound;
