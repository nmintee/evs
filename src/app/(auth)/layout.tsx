import Image from "next/image";
import { Header } from "@/components/layout/header";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative min-h-screen w-full bg-[#568acc] overflow-x-hidden flex flex-col items-center justify-center pt-24 px-4 sm:px-6 md:px-8 font-inter">
      <Header />
      
      {/* Background Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Abstract Image Layer */}
        <div className="absolute inset-0 opacity-55">
          <Image
            src="/background.png"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        {/* Top left gradient glow */}
        <div 
          className="absolute left-3 top-4 w-[305px] h-[142px] rounded-full blur-[100px]"
          style={{ backgroundImage: "linear-gradient(90deg, #3b60ac, #3862b0)" }}
        />
        
        {/* Center right gradient glow */}
        <div 
          className="absolute left-[577px] top-[353px] w-[395px] h-[161px] rounded-full blur-[120px] opacity-70"
          style={{ backgroundImage: "linear-gradient(90deg, rgb(52, 80, 163), rgb(78, 102, 176), rgb(89, 112, 180))" }}
        />
        
        {/* Bottom right gradient glow */}
        <div 
          className="absolute right-0 bottom-0 w-[305px] h-[142px] rounded-full blur-[100px]"
          style={{ backgroundImage: "linear-gradient(100deg, rgb(99, 134, 197), rgb(122, 152, 208))" }}
        />
      </div>

      {/* Main Form Content */}
      <div className="relative z-10 w-full flex justify-center py-12">
        {children}
      </div>
    </main>
  );
}
