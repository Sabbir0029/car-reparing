import { Card } from '@/components/ui/card'
import { TrendingUp, ShoppingCart, Package, DollarSign } from 'lucide-react'

const kpis = [
  {
    label: 'Total Sales',
    value: '$143,824',
    icon: DollarSign,
    trend: '+12.5%',
    color: 'bg-primary/10 text-primary',
  },
  {
    label: 'Orders',
    value: '12',
    icon: ShoppingCart,
    trend: '+8.2%',
    color: 'bg-secondary/10 text-secondary',
  },
  {
    label: 'Products',
    value: '7',
    icon: Package,
    trend: '+4.1%',
    color: 'bg-accent/20 text-accent-foreground',
  },
  {
    label: 'Revenue',
    value: '$3,287.49',
    icon: TrendingUp,
    trend: '+24.5%',
    color: 'bg-primary/10 text-primary',
  },
]

export function KPICards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {kpis.map((kpi) => {
        const Icon = kpi.icon
        return (
          <Card key={kpi.label} className="p-6 flex flex-col gap-4 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">{kpi.label}</span>
              <div className={`p-2 rounded-lg ${kpi.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">{kpi.value}</h3>
              <p className="text-xs md:text-sm text-green-600 font-medium">{kpi.trend} from last month</p>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
