import { Settings2, Wifi, Database } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-surface/80 backdrop-blur-xl border-b border-primary/10 sticky top-0 z-50 flex justify-between items-center px-6 py-4 w-full">
      <div className="text-primary font-headline font-black tracking-widest text-lg">
        CircuitJester
      </div>

      <nav className="hidden md:flex gap-8 items-center">
        <a
          className="text-primary border-b-2 border-primary pb-1 font-headline tracking-tight text-sm hover:text-primary/80 transition-colors"
          href="#schematics"
        >
          SCHEMATICS
        </a>
        <a
          className="text-outline-variant font-medium font-headline tracking-tight text-sm hover:text-primary transition-colors"
          href="#logs"
        >
          LOGS
        </a>
        <a
          className="text-outline-variant font-medium font-headline tracking-tight text-sm hover:text-primary transition-colors"
          href="#stack"
        >
          STACK
        </a>
        <a
          className="text-outline-variant font-medium font-headline tracking-tight text-sm hover:text-primary transition-colors"
          href="#terminal"
        >
          TERMINAL
        </a>
      </nav>

      <div className="flex gap-4 items-center text-primary">
        <button className="hover:scale-110 transition-transform cursor-pointer p-1">
          <Settings2 size={20} />
        </button>
        <button className="hover:scale-110 transition-transform cursor-pointer p-1">
          <Wifi size={20} />
        </button>
        <button className="hover:scale-110 transition-transform cursor-pointer p-1">
          <Database size={20} />
        </button>
      </div>
    </header>
  );
}
