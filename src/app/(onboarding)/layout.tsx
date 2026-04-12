import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Set Up Your Journey — PeakPath",
}

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#6C3CE1]/5 to-[#00C6AE]/5 px-4 py-12">
      <div className="w-full max-w-lg space-y-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Peak<span className="text-[#6C3CE1]">Path</span>
          </h1>
        </div>
        {children}
      </div>
    </div>
  )
}
