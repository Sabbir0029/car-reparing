// 'use client'

// import { Card } from '@/components/ui/card'
// import { Button } from '@/components/ui/button'
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
// import { ChevronDown } from 'lucide-react'

// const data = [
//   { month: 'Jan', sales: 4000, revenue: 2400 },
//   { month: 'Feb', sales: 3500, revenue: 2100 },
//   { month: 'Mar', sales: 4200, revenue: 2400 },
//   { month: 'Apr', sales: 3800, revenue: 2200 },
//   { month: 'May', sales: 5100, revenue: 3100 },
//   { month: 'Jun', sales: 4900, revenue: 2800 },
// ]

// export function AverageSales() {
//   return (
//     <Card className="p-6 flex flex-col gap-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h2 className="text-lg font-semibold text-foreground">Average Sales</h2>
//           <p className="text-sm text-muted-foreground mt-1">Monthly performance trend</p>
//         </div>
//         <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
//           Current Month
//           <ChevronDown className="w-4 h-4" />
//         </Button>
//       </div>

//       <div className="w-full h-64">
//         <ResponsiveContainer width="100%" height="100%">
//           <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
//             <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
//             <XAxis dataKey="month" stroke="hsl(var(--color-muted-foreground))" />
//             <YAxis stroke="hsl(var(--color-muted-foreground))" />
//             <Tooltip
//               contentStyle={{
//                 backgroundColor: 'hsl(var(--color-card))',
//                 border: '1px solid hsl(var(--color-border))',
//                 borderRadius: '8px',
//               }}
//               cursor={{ fill: 'hsl(var(--color-primary) / 0.1)' }}
//             />
//             <Legend />
//             <Bar dataKey="sales" fill="hsl(var(--color-primary))" radius={[8, 8, 0, 0]} />
//             <Bar dataKey="revenue" fill="hsl(var(--color-secondary))" radius={[8, 8, 0, 0]} />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//       <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
//         <div>
//           <p className="text-sm text-muted-foreground">Average Monthly Sales</p>
//           <p className="text-xl font-bold text-primary mt-1">$12,201</p>
//         </div>
//         <div>
//           <p className="text-sm text-muted-foreground">Average Monthly Revenue</p>
//           <p className="text-xl font-bold text-secondary mt-1">$100,799</p>
//         </div>
//       </div>
//     </Card>
//   )
// }
