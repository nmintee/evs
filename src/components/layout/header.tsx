import Image from "next/image";
import { ChevronDown } from "lucide-react";

export function Header() {
  return (
    <header className="absolute top-0 left-0 w-full h-24 bg-white drop-shadow-[0px_4px_3px_rgba(0,0,0,0.09)] flex items-center justify-between px-16 pt-3 pb-1 z-50">
      <div className="flex items-center justify-center w-20 h-10 shrink-0">
        <div className="relative w-[84px] h-[36px] overflow-clip shrink-0">
          <Image
            src="/logo-wide.svg"
            alt="Company Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
        <div className="relative w-6 h-[18px] overflow-clip shrink-0 rounded-[2px]">
          <Image
            src="/us-flag.svg"
            alt="US Flag"
            fill
            className="object-cover"
          />
        </div>
        <ChevronDown className="w-6 h-6 text-gray-700" />
      </div>
    </header>
  );
}
