import { FlowField } from "@/components/FlowField";
import { HeaderBar } from "@/components/HeaderBar";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-white text-neutral-950">
      <FlowField />
      <HeaderBar />
      <main className="relative z-10 flex flex-1 items-center justify-center px-6">
        <div className="rounded-full bg-white/75 px-10 py-6 backdrop-blur-[2px]">
          <h1 className="text-center text-5xl font-medium tracking-[-0.04em] text-neutral-950 sm:text-7xl">
            KafkaLab
          </h1>
        </div>
      </main>
    </div>
  );
}
