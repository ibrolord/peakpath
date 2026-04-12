import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#6C3CE1]/5 to-[#00C6AE]/5 px-4">
      <div className="max-w-2xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Peak<span className="text-[#6C3CE1]">Path</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            From Vision to Daily Action — With Your Accountability Circle
          </p>
          <p className="text-base text-muted-foreground max-w-lg mx-auto">
            Bridge the gap between your 5-year vision and today&apos;s tasks.
            Accountability partners boost goal achievement from 43% to 76%.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-[#6C3CE1] hover:bg-[#6C3CE1]/90">
            <Link href="/signup">Start My Journey</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-6 pt-8 text-center">
          <div className="space-y-1">
            <p className="text-2xl font-bold text-[#6C3CE1]">5-Layer</p>
            <p className="text-sm text-muted-foreground">Goal Hierarchy</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-[#00C6AE]">76%</p>
            <p className="text-sm text-muted-foreground">Achievement Rate</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-[#6C3CE1]">2-Person</p>
            <p className="text-sm text-muted-foreground">Accountability Circle</p>
          </div>
        </div>
      </div>
    </main>
  )
}
