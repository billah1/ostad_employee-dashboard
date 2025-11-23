'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ChevronDown, Plus, Edit2, Trash2, Archive, Eye } from 'lucide-react'
import EmployeeForm from '@/components/employee-form'
import EmployeeTable from '@/components/employee-table'
import EmployeeCards from '@/components/employee-cards'
import { useToast } from '@/hooks/use-toast'

export interface Employee {
  id: string
  name: string
  department: string
  role: string
  status: 'Active' | 'Inactive'
  joiningDate: string
  performance: number
  archived: boolean
}

const MOCK_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'John Doe',
    department: 'HR',
    role: 'Manager',
    status: 'Active',
    joiningDate: '2023-01-10',
    performance: 85,
    archived: false,
  },
  {
    id: '2',
    name: 'Jane Smith',
    department: 'Engineering',
    role: 'Senior Developer',
    status: 'Active',
    joiningDate: '2022-05-15',
    performance: 92,
    archived: false,
  },
  {
    id: '3',
    name: 'Bob Johnson',
    department: 'Sales',
    role: 'Developer',
    status: 'Active',
    joiningDate: '2022-05-16',
    performance: 78,
    archived: false,
  },
]

export default function EmployeeDashboard() {
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES)
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>(MOCK_EMPLOYEES)
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [showArchived, setShowArchived] = useState(false)
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table')
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [showForm, setShowForm] = useState(false)
  const { toast } = useToast()

  // Get unique departments
  const departments = Array.from(
    new Set(employees.map((emp) => emp.department))
  )

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      applyFilters()
    }, 300)
    return () => clearTimeout(timer)
  }, [searchTerm, departmentFilter, statusFilter, showArchived, employees])

  const applyFilters = useCallback(() => {
    let filtered = employees.filter((emp) => {
      // Archive filter
      if (!showArchived && emp.archived) return false
      if (showArchived && !emp.archived) return false

      // Search filter
      const searchLower = searchTerm.toLowerCase()
      const matchesSearch =
        emp.name.toLowerCase().includes(searchLower) ||
        emp.department.toLowerCase().includes(searchLower) ||
        emp.role.toLowerCase().includes(searchLower)

      if (!matchesSearch) return false

      // Department filter
      if (departmentFilter !== 'all' && emp.department !== departmentFilter)
        return false

      // Status filter
      if (statusFilter !== 'all' && emp.status !== statusFilter) return false

      return true
    })

    setFilteredEmployees(filtered)
  }, [employees, searchTerm, departmentFilter, statusFilter, showArchived])

  const handleAddEmployee = (data: Omit<Employee, 'id' | 'archived'>) => {
    const newEmployee: Employee = {
      ...data,
      id: Date.now().toString(),
      archived: false,
    }
    setEmployees([...employees, newEmployee])
    setShowForm(false)
    setEditingEmployee(null)
    toast({
      title: 'Success',
      description: 'Employee added successfully',
    })
  }

  const handleUpdateEmployee = (data: Omit<Employee, 'id' | 'archived'>) => {
    if (!editingEmployee) return
    setEmployees(
      employees.map((emp) =>
        emp.id === editingEmployee.id ? { ...emp, ...data } : emp
      )
    )
    setShowForm(false)
    setEditingEmployee(null)
    toast({
      title: 'Success',
      description: 'Employee updated successfully',
    })
  }

  const handleArchiveEmployee = (id: string) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id ? { ...emp, archived: !emp.archived } : emp
      )
    )
    toast({
      title: 'Success',
      description: showArchived ? 'Employee restored' : 'Employee archived',
    })
  }

  const handleDeleteEmployee = (id: string) => {
    setEmployees(employees.filter((emp) => emp.id !== id))
    toast({
      title: 'Success',
      description: 'Employee deleted',
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Employee Dashboard</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage your workforce efficiently
              </p>
            </div>
            <Button
              onClick={() => {
                setEditingEmployee(null)
                setShowForm(!showForm)
              }}
              size="lg"
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Employee
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Form Section */}
        {showForm && (
          <Card className="mb-8 p-6">
            <EmployeeForm
              employee={editingEmployee || undefined}
              onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}
              onCancel={() => {
                setShowForm(false)
                setEditingEmployee(null)
              }}
            />
          </Card>
        )}

        {/* Filters Section */}
        <Card className="mb-8 p-4">
          <div className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              {/* Search */}
              <div className="flex-1">
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Search
                </label>
                <Input
                  placeholder="Search by name, department, or role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-10"
                />
              </div>

              {/* Department Filter */}
              <div className="w-full sm:w-48">
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Department
                </label>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="h-10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Status Filter */}
              <div className="w-full sm:w-40">
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Status
                </label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="h-10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* View Toggle */}
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'table' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('table')}
                >
                  Table
                </Button>
                <Button
                  variant={viewMode === 'card' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('card')}
                >
                  Card
                </Button>
              </div>

              {/* Show Archived Toggle */}
              <Button
                variant={showArchived ? 'default' : 'outline'}
                size="sm"
                onClick={() => setShowArchived(!showArchived)}
                className="gap-2"
              >
                <Archive className="h-4 w-4" />
                {showArchived ? 'Active' : 'Archived'}
              </Button>
            </div>

            {/* Results */}
            <div className="text-sm text-muted-foreground">
              Showing {filteredEmployees.length} of {employees.length} employees
            </div>
          </div>
        </Card>

        {/* Empty State */}
        {filteredEmployees.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <p className="mb-2 text-lg font-semibold text-foreground">
                No employees found
              </p>
              <p className="text-muted-foreground">
                Try adjusting your filters or add a new employee
              </p>
            </div>
          </Card>
        ) : (
          <>
            {/* Table View */}
            {viewMode === 'table' && (
              <EmployeeTable
                employees={filteredEmployees}
                onEdit={(emp) => {
                  setEditingEmployee(emp)
                  setShowForm(true)
                }}
                onArchive={handleArchiveEmployee}
                onDelete={handleDeleteEmployee}
              />
            )}

            {/* Card View */}
            {viewMode === 'card' && (
              <EmployeeCards
                employees={filteredEmployees}
                onEdit={(emp) => {
                  setEditingEmployee(emp)
                  setShowForm(true)
                }}
                onArchive={handleArchiveEmployee}
                onDelete={handleDeleteEmployee}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
