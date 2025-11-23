'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Employee } from '@/app/page'

interface EmployeeFormProps {
  employee?: Employee
  onSubmit: (data: Omit<Employee, 'id' | 'archived'>) => void
  onCancel: () => void
}

const DEPARTMENTS = ['HR', 'Engineering', 'Sales', 'Marketing', 'Operations']
const ROLES = ['Manager', 'Senior Developer', 'Developer', 'Analyst', 'Coordinator']

export default function EmployeeForm({
  employee,
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const [formData, setFormData] = useState({
    name: employee?.name || '',
    department: employee?.department || '',
    role: employee?.role || '',
    status: employee?.status || 'Active',
    joiningDate: employee?.joiningDate || '',
    performance: employee?.performance || 75,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.department) newErrors.department = 'Department is required'
    if (!formData.role) newErrors.role = 'Role is required'
    if (!formData.joiningDate) newErrors.joiningDate = 'Joining date is required'

    const joiningDate = new Date(formData.joiningDate)
    if (joiningDate > new Date()) {
      newErrors.joiningDate = 'Joining date cannot be in the future'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit({
        name: formData.name,
        department: formData.department,
        role: formData.role,
        status: formData.status as 'Active' | 'Inactive',
        joiningDate: formData.joiningDate,
        performance: formData.performance,
      })
    }
  }

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="mb-6 text-xl font-semibold text-foreground">
        {employee ? 'Edit Employee' : 'Add New Employee'}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Name *
          </label>
          <Input
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Full name"
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-destructive">{errors.name}</p>
          )}
        </div>

        {/* Department */}
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Department *
          </label>
          <Select
            value={formData.department}
            onValueChange={(value) => handleChange('department', value)}
          >
            <SelectTrigger className={errors.department ? 'border-destructive' : ''}>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {DEPARTMENTS.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.department && (
            <p className="mt-1 text-xs text-destructive">{errors.department}</p>
          )}
        </div>

        {/* Role */}
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Role *
          </label>
          <Select
            value={formData.role}
            onValueChange={(value) => handleChange('role', value)}
          >
            <SelectTrigger className={errors.role ? 'border-destructive' : ''}>
              <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.role && (
            <p className="mt-1 text-xs text-destructive">{errors.role}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Status
          </label>
          <Select
            value={formData.status}
            onValueChange={(value) => handleChange('status', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Joining Date */}
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Joining Date *
          </label>
          <Input
            type="date"
            value={formData.joiningDate}
            onChange={(e) => handleChange('joiningDate', e.target.value)}
            className={errors.joiningDate ? 'border-destructive' : ''}
          />
          {errors.joiningDate && (
            <p className="mt-1 text-xs text-destructive">{errors.joiningDate}</p>
          )}
        </div>

        {/* Performance */}
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Performance Score ({formData.performance}%)
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={formData.performance}
            onChange={(e) => handleChange('performance', parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <Button type="submit" className="gap-2">
          {employee ? 'Update Employee' : 'Add Employee'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
