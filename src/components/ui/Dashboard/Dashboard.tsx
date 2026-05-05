'use client'

import { FormulationStatus } from "./FormulationStatus"
import { Header } from "./Header"
import { KPICards } from "./KPICards"
import { RecentResults } from "./RecentResults"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl space-y-6">
        {/* Header */}
        <Header />

        {/* KPI Cards Row */}
        <KPICards />

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulation Status */}
          <FormulationStatus />

          {/* Success Rate and Average Sales */}
          <div className="lg:col-span-2 space-y-6">
            {/* <SuccessRate /> */}
            {/* <AverageSales /> */}
          </div>
        </div>

        {/* Recent Results Table */}
        <RecentResults />
      </div>
    </div>
  )
}
