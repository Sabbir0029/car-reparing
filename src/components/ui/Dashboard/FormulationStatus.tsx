import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'

export function FormulationStatus() {
  return (
    <Card className="p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Formulation Status</h2>
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {/* In Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">In Progress</span>
            <span className="text-xs text-muted-foreground">65%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all"
              style={{ width: '65%' }}
            />
          </div>
        </div>

        {/* Estimated Processing */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Estimated Processing</span>
            <span className="text-xs text-muted-foreground">85%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-secondary to-primary rounded-full transition-all"
              style={{ width: '85%' }}
            />
          </div>
        </div>
      </div>

      <Button variant="outline" className="w-full text-sm">
        View Details
      </Button>
    </Card>
  )
}
