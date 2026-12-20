import { FlowField } from "@/components/FlowField";
import { HeaderBar } from "@/components/HeaderBar";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#09090b] text-red-500">
      <FlowField />
      <HeaderBar />
      <main className="relative z-10 flex flex-1 items-center justify-center px-6">
        <h1 className="text-center text-5xl font-medium tracking-[-0.04em] text-red-500 sm:text-7xl">
          KafkaLab
        </h1>
      </main>
    </div>
  );
}
