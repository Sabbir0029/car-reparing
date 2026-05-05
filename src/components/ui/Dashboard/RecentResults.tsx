import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'

const results = [
  {
    id: 1,
    customer: 'Design System',
    status: 'Finished',
    amount: '£ 455.00',
    updated: '12/04',
    category: 'Product',
  },
  {
    id: 2,
    customer: 'Design System',
    status: 'Updated or creating campaign',
    amount: '£ 123.00',
    updated: '11/28',
    category: 'Marketing',
  },
  {
    id: 3,
    customer: '4 orders',
    status: 'Finished',
    amount: '£ 789.00',
    updated: '10/15',
    category: 'Sales',
  },
  {
    id: 4,
    customer: 'Integration',
    status: 'Pending',
    amount: '£ 456.00',
    updated: '09/20',
    category: 'Development',
  },
  {
    id: 5,
    customer: 'API Setup',
    status: 'In Progress',
    amount: '£ 234.00',
    updated: '08/10',
    category: 'Backend',
  },
]

const statusStyles: Record<string, string> = {
  'Finished': 'bg-green-100 text-green-700',
  'Updated or creating campaign': 'bg-blue-100 text-blue-700',
  'Pending': 'bg-yellow-100 text-yellow-700',
  'In Progress': 'bg-purple-100 text-purple-700',
}

export function RecentResults() {
  return (
    <Card className="p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Recent Results</h2>
        <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
          All Results
          <ChevronDown className="w-4 h-4" />
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Customer / Project</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Status</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden md:table-cell">Category</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Amount</th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground hidden sm:table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="px-4 py-4 font-medium text-foreground">{result.customer}</td>
                <td className="px-4 py-4 hidden sm:table-cell">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[result.status] || 'bg-muted text-muted-foreground'}`}>
                    {result.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-muted-foreground hidden md:table-cell">{result.category}</td>
                <td className="px-4 py-4 text-right font-semibold text-foreground">{result.amount}</td>
                <td className="px-4 py-4 text-center text-muted-foreground hidden sm:table-cell">{result.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
        <span className="text-sm text-muted-foreground">Showing 5 of 248 results</span>
      </div>
    </Card>
  )
}
