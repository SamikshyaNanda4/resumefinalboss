// import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <div className="flex-col align-sub justify-center">
          <h1 className="text-amber-900">Samikshya Nanda </h1>
        <Button variant="destructive">Sign Out</Button>
        </div>
    </div>
  );
}
