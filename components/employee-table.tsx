'use client'

import { Employee } from '@/app/page'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Edit2, Trash2, Archive } from 'lucide-react'

interface EmployeeTableProps {
  employees: Employee[]
  onEdit: (employee: Employee) => void
  onArchive: (id: string) => void
  onDelete: (id: string) => void
}

export default function EmployeeTable({
  employees,
  onEdit,
  onArchive,
  onDelete,
}: EmployeeTableProps) {
  const getStatusColor = (status: string) => {
    return status === 'Active'
      ? 'bg-green-50 text-green-700 border-green-200'
      : 'bg-gray-50 text-gray-700 border-gray-200'
  }

  const getPerformanceColor = (performance: number) => {
    if (performance >= 85) return 'bg-green-100'
    if (performance >= 70) return 'bg-blue-100'
    return 'bg-yellow-100'
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                Department
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                Role
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                Status
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                Joining Date
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                Performance
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {employees.map((employee) => (
              <tr key={employee.id} className="hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4 text-sm text-foreground font-medium">
                  {employee.name}
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {employee.department}
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {employee.role}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border ${getStatusColor(
                      employee.status
                    )}`}
                  >
                    {employee.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {new Date(employee.joiningDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-2 w-16 rounded-full ${getPerformanceColor(
                        employee.performance
                      )}`}
                    />
                    <span className="text-xs font-medium text-foreground">
                      {employee.performance}%
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onEdit(employee)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onArchive(employee.id)}
                      className="h-8 w-8 p-0"
                    >
                      <Archive className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onDelete(employee.id)}
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
