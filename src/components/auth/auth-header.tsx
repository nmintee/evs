import Image from "next/image";

export function AuthHeader() {
  return (
    <div className="absolute top-0 left-0 w-full bg-white flex h-[96px] items-center justify-between pt-[12px] pb-[4px] px-[64px] drop-shadow-[0px_4px_3px_rgba(0,0,0,0.09)] z-50">
      {/* Left: Company Logo */}
      <div className="flex items-center justify-center h-[40px] w-[80px] shrink-0">
        <div className="relative h-[36px] w-[84px] overflow-hidden">
          <Image
            src="/assets/logo-wide.svg"
            alt="Company Logo"
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* Right: Language Selector */}
      <div className="flex items-center justify-center gap-[8px] shrink-0 cursor-pointer">
        <div className="relative h-[18px] w-[24px] overflow-hidden">
          <Image
            src="/assets/flag-icon.svg"
            alt="English"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative size-[24px] overflow-hidden">
          <Image
            src="/assets/arrow-down.svg"
            alt="Dropdown"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
