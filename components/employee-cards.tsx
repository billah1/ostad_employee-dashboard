'use client'

import { Employee } from '@/app/page'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Edit2, Trash2, Archive } from 'lucide-react'

interface EmployeeCardsProps {
  employees: Employee[]
  onEdit: (employee: Employee) => void
  onArchive: (id: string) => void
  onDelete: (id: string) => void
}

export default function EmployeeCards({
  employees,
  onEdit,
  onArchive,
  onDelete,
}: EmployeeCardsProps) {
  const getStatusColor = (status: string) => {
    return status === 'Active'
      ? 'bg-green-50 text-green-700 border-green-200'
      : 'bg-gray-50 text-gray-700 border-gray-200'
  }

  const getPerformanceColor = (performance: number) => {
    if (performance >= 85) return 'text-green-600'
    if (performance >= 70) return 'text-blue-600'
    return 'text-yellow-600'
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {employees.map((employee) => (
        <Card key={employee.id} className="p-4 flex flex-col">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-foreground">
              {employee.name}
            </h3>
            <p className="text-sm text-muted-foreground">{employee.role}</p>
          </div>

          <div className="space-y-2 mb-4 flex-1">
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">Department</span>
              <span className="text-sm font-medium text-foreground">
                {employee.department}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">Status</span>
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border ${getStatusColor(
                  employee.status
                )}`}
              >
                {employee.status}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">Joining Date</span>
              <span className="text-sm text-foreground">
                {new Date(employee.joiningDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Performance</span>
              <span className={`text-sm font-semibold ${getPerformanceColor(employee.performance)}`}>
                {employee.performance}%
              </span>
            </div>
          </div>

          <div className="flex gap-2 border-t pt-4">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onEdit(employee)}
              className="flex-1 gap-2"
            >
              <Edit2 className="h-4 w-4" />
              Edit
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onArchive(employee.id)}
              className="flex-1 gap-2"
            >
              <Archive className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onDelete(employee.id)}
              className="flex-1 gap-2 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
