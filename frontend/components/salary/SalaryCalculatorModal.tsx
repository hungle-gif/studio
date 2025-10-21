'use client';

import { useState, useEffect } from 'react';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';

interface SalaryCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function SalaryCalculatorModal({ isOpen, onClose, onSuccess }: SalaryCalculatorModalProps) {
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);

  const [formData, setFormData] = useState({
    employee_id: '',
    month: new Date().toISOString().slice(0, 7), // YYYY-MM
    base_salary: 0,
    projects: [] as any[],
    bonus: 0,
    deduction: 0,
    notes: '',
  });

  const [totalSalary, setTotalSalary] = useState(0);

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  useEffect(() => {
    // Calculate total salary from projects
    const projectsSalary = formData.projects.reduce((sum, p) => sum + (p.salary || 0), 0);
    const total = formData.base_salary + projectsSalary + formData.bonus - formData.deduction;
    setTotalSalary(total);
  }, [formData]);

  const loadData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      // Load employees
      const employeesRes = await fetch('http://localhost:8000/api/employees/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (employeesRes.ok) {
        const data = await employeesRes.json();
        setEmployees(data.items || []);
      }

      // Load projects
      const projectsRes = await fetch('http://localhost:8000/api/projects/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (projectsRes.ok) {
        const data = await projectsRes.json();
        setProjects(data.items || []);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleEmployeeChange = (employeeId: string) => {
    const employee = employees.find(e => e.id === employeeId);
    if (employee) {
      setSelectedEmployee(employee);
      setFormData(prev => ({
        ...prev,
        employee_id: employeeId,
        base_salary: employee.base_salary || 0,
      }));
    }
  };

  const handleAddProject = () => {
    setFormData(prev => ({
      ...prev,
      projects: [...prev.projects, { project_id: '', project_name: '', salary: 0 }]
    }));
  };

  const handleRemoveProject = (index: number) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const handleProjectChange = (index: number, field: string, value: any) => {
    const newProjects = [...formData.projects];
    newProjects[index] = { ...newProjects[index], [field]: value };

    if (field === 'project_id') {
      const project = projects.find(p => p.id === value);
      if (project) {
        newProjects[index].project_name = project.customer_name;
      }
    }

    setFormData(prev => ({ ...prev, projects: newProjects }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Vui lòng đăng nhập');
        return;
      }

      const payload = {
        employee_id: formData.employee_id,
        month: formData.month,
        base_salary: formData.base_salary,
        bonus: formData.bonus,
        deduction: formData.deduction,
        total_amount: totalSalary,
        projects_detail: formData.projects,
        notes: formData.notes,
        status: 'pending',
      };

      const response = await fetch('http://localhost:8000/api/salaries/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Có lỗi xảy ra');
      }

      alert('Tạo bảng lương thành công!');
      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('Error creating salary:', error);
      alert(error.message || 'Có lỗi xảy ra khi tạo bảng lương');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Tạo Bảng Lương" size="xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Employee & Month Selection */}
        <Card className="p-4">
          <h3 className="text-lg font-semibold mb-4">Thông Tin Cơ Bản</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Nhân Viên <span className="text-red-500">*</span>
              </label>
              <Select
                required
                value={formData.employee_id}
                onChange={(e) => handleEmployeeChange(e.target.value)}
                options={[
                  { value: '', label: '-- Chọn nhân viên --' },
                  ...employees.map(emp => ({
                    value: emp.id,
                    label: `${emp.name} - ${emp.role}`
                  }))
                ]}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Tháng <span className="text-red-500">*</span>
              </label>
              <Input
                type="month"
                required
                value={formData.month}
                onChange={(e) => setFormData(prev => ({ ...prev, month: e.target.value }))}
              />
            </div>
          </div>
        </Card>

        {/* Base Salary */}
        <Card className="p-4">
          <h3 className="text-lg font-semibold mb-4">Lương Cơ Bản</h3>
          <div>
            <label className="block text-sm font-medium mb-2">Lương Cơ Bản (VNĐ)</label>
            <Input
              type="number"
              value={formData.base_salary}
              onChange={(e) => setFormData(prev => ({ ...prev, base_salary: parseFloat(e.target.value) || 0 }))}
              placeholder="0"
            />
            {selectedEmployee && (
              <p className="text-sm text-gray-500 mt-1">
                Lương mặc định: {selectedEmployee.base_salary?.toLocaleString()} VNĐ/tháng
              </p>
            )}
          </div>
        </Card>

        {/* Projects */}
        <Card className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Dự Án Tham Gia</h3>
            <Button type="button" variant="outline" size="sm" onClick={handleAddProject}>
              + Thêm Dự Án
            </Button>
          </div>

          {formData.projects.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              Chưa có dự án nào. Nhấn "Thêm Dự Án" để thêm.
            </p>
          ) : (
            <div className="space-y-3">
              {formData.projects.map((project, index) => (
                <div key={index} className="flex gap-2 items-start p-3 border rounded">
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">Dự Án</label>
                    <Select
                      value={project.project_id}
                      onChange={(e) => handleProjectChange(index, 'project_id', e.target.value)}
                      options={[
                        { value: '', label: '-- Chọn dự án --' },
                        ...projects.map(p => ({
                          value: p.id,
                          label: `${p.customer_name} - ${p.shoot_date}`
                        }))
                      ]}
                    />
                  </div>
                  <div className="w-40">
                    <label className="block text-sm font-medium mb-1">Lương (VNĐ)</label>
                    <Input
                      type="number"
                      value={project.salary}
                      onChange={(e) => handleProjectChange(index, 'salary', parseFloat(e.target.value) || 0)}
                      placeholder="0"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleRemoveProject(index)}
                    className="mt-6"
                  >
                    Xóa
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Bonus & Deduction */}
        <Card className="p-4">
          <h3 className="text-lg font-semibold mb-4">Thưởng & Khấu Trừ</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Thưởng (VNĐ)</label>
              <Input
                type="number"
                value={formData.bonus}
                onChange={(e) => setFormData(prev => ({ ...prev, bonus: parseFloat(e.target.value) || 0 }))}
                placeholder="0"
              />
              <p className="text-sm text-gray-500 mt-1">Thưởng thêm (nếu có)</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Khấu Trừ (VNĐ)</label>
              <Input
                type="number"
                value={formData.deduction}
                onChange={(e) => setFormData(prev => ({ ...prev, deduction: parseFloat(e.target.value) || 0 }))}
                placeholder="0"
              />
              <p className="text-sm text-gray-500 mt-1">Phạt, vắng mặt, v.v.</p>
            </div>
          </div>
        </Card>

        {/* Summary */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <h3 className="text-lg font-semibold mb-4">Tổng Kết</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Lương cơ bản:</span>
              <span className="font-medium">{formData.base_salary.toLocaleString()} VNĐ</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Lương dự án ({formData.projects.length} dự án):</span>
              <span className="font-medium">
                {formData.projects.reduce((sum, p) => sum + (p.salary || 0), 0).toLocaleString()} VNĐ
              </span>
            </div>
            <div className="flex justify-between text-sm text-green-600">
              <span>Thưởng:</span>
              <span className="font-medium">+{formData.bonus.toLocaleString()} VNĐ</span>
            </div>
            <div className="flex justify-between text-sm text-red-600">
              <span>Khấu trừ:</span>
              <span className="font-medium">-{formData.deduction.toLocaleString()} VNĐ</span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between text-lg font-bold">
              <span>TỔNG LƯƠNG:</span>
              <span className="text-blue-600">{totalSalary.toLocaleString()} VNĐ</span>
            </div>
          </div>
        </Card>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-2">Ghi Chú</label>
          <textarea
            className="w-full border border-gray-300 rounded-md p-2 min-h-[80px]"
            value={formData.notes}
            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Thêm ghi chú về bảng lương..."
          />
        </div>

        <ModalFooter>
          <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
            Hủy
          </Button>
          <Button type="submit" disabled={loading || !formData.employee_id}>
            {loading ? 'Đang lưu...' : 'Tạo Bảng Lương'}
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}
