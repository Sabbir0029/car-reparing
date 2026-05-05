// 'use client'

// import { Card } from '@/components/ui/card'
// import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

// const data = [
//   { name: 'Success', value: 51.2 },
//   { name: 'Pending', value: 48.8 },
// ]

// const COLORS = ['hsl(var(--color-primary) / 1)', 'hsl(var(--color-muted) / 1)']

// export function SuccessRate() {
//   return (
//     <Card className="p-6 flex flex-col gap-6">
//       <div>
//         <h2 className="text-lg font-semibold text-foreground mb-2">Success Rate</h2>
//         <p className="text-sm text-muted-foreground">Last 30 days performance</p>
//       </div>

//       <div className="flex items-center gap-8">
//         <div className="flex-1 min-h-48">
//           <ResponsiveContainer width="100%" height={200}>
//             <PieChart>
//               <Pie
//                 data={data}
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={60}
//                 outerRadius={80}
//                 dataKey="value"
//               >
//                 {data.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         <div className="flex flex-col gap-4">
//           <div className="text-center">
//             <p className="text-4xl font-bold text-primary">51.2%</p>
//             <p className="text-sm text-muted-foreground mt-1">Current rate</p>
//           </div>
//           <div className="space-y-2 text-sm">
//             <div className="flex items-center gap-2">
//               <div className="w-3 h-3 rounded-full bg-primary" />
//               <span className="text-muted-foreground">51.2% Success</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-3 h-3 rounded-full bg-muted" />
//               <span className="text-muted-foreground">48.8% Pending</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Card>
//   )
// }
