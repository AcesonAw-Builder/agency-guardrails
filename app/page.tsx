import { SimulationEngine } from '@/components/SimulationEngine'

export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-xl">
      <SimulationEngine scenarioId="file-agent" />
    </main>
  )
}
