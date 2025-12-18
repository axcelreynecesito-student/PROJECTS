import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Select, Textarea } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { StatusChip } from '../components/ui/StatusChip';
import { Toast } from '../components/ui/Toast';
import { mockViolations, mockStudents, mockViolationTypes, Violation } from '../data/mockData';

export function Violations() {
  const [violations] = useState<Violation[]>(mockViolations);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as const });

  const filteredViolations = violations.filter(violation => {
    const student = mockStudents.find(s => s.id === violation.student_id);
    const studentName = student ? `${student.first_name} ${student.last_name}` : '';
    return studentName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleAddViolation = () => {
    setToast({ show: true, message: 'Violation recorded successfully!', type: 'success' });
    setIsAddModalOpen(false);
  };

  const columns = [
    {
      key: 'student',
      label: 'Student',
      render: (violation: Violation) => {
        const student = mockStudents.find(s => s.id === violation.student_id);
        return student ? (
          <div>
            <p className="text-[#1A1A1A]">{student.first_name} {student.last_name}</p>
            <p className="text-xs text-gray-600">{student.student_number}</p>
          </div>
        ) : 'N/A';
      }
    },
    {
      key: 'violation_type',
      label: 'Violation Type',
      render: (violation: Violation) => {
        const type = mockViolationTypes.find(vt => vt.id === violation.violation_type_id);
        return type?.name || 'N/A';
      }
    },
    {
      key: 'category',
      label: 'Category',
      render: (violation: Violation) => {
        const type = mockViolationTypes.find(vt => vt.id === violation.violation_type_id);
        return type?.category || 'N/A';
      }
    },
    {
      key: 'severity',
      label: 'Severity',
      render: (violation: Violation) => {
        const type = mockViolationTypes.find(vt => vt.id === violation.violation_type_id);
        return type ? (
          <StatusChip
            status={type.severity_level}
            variant={
              type.severity_level === 'Critical' ? 'error' :
              type.severity_level === 'Major' ? 'warning' :
              type.severity_level === 'Moderate' ? 'info' :
              'default'
            }
          />
        ) : 'N/A';
      }
    },
    { key: 'date_of_violation', label: 'Date' },
    { key: 'remarks', label: 'Remarks' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[#1A1A1A]">Violations Management</h2>
          <p className="text-sm text-gray-600 mt-1">Record and track student violations</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Record Violation
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search by student name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-[#EFEFEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#73A38D]"
        />
      </div>

      {/* Table */}
      <Table columns={columns} data={filteredViolations} />

      {/* Add Violation Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Record New Violation"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddViolation}>
              Record Violation
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select
            label="Student"
            options={[
              { value: '', label: 'Select Student' },
              ...mockStudents.map(s => ({
                value: s.id.toString(),
                label: `${s.student_number} - ${s.first_name} ${s.last_name}`
              }))
            ]}
            required
          />
          <Select
            label="Violation Type"
            options={[
              { value: '', label: 'Select Violation Type' },
              ...mockViolationTypes.map(vt => ({
                value: vt.id.toString(),
                label: `${vt.name} (${vt.severity_level})`
              }))
            ]}
            required
          />
          <Input
            type="date"
            label="Date of Violation"
            required
          />
          <Textarea
            label="Remarks"
            placeholder="Describe the violation incident..."
            rows={4}
            required
          />
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Once a violation is recorded, a ticket can be issued to the student. 
              Make sure all information is accurate before submitting.
            </p>
          </div>
        </div>
      </Modal>

      {/* Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
}
