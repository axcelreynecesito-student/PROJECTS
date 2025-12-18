import { useState } from 'react';
import { Plus, Search, Download, QrCode } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Select } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { StatusChip } from '../components/ui/StatusChip';
import { Toast } from '../components/ui/Toast';
import { mockStudents, mockColleges, Student } from '../data/mockData';

interface StudentsProps {
  onViewStudent: (studentId: number) => void;
}

export function Students({ onViewStudent }: StudentsProps) {
  const [students] = useState<Student[]>(mockStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCollege, setFilterCollege] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as const });

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.student_number.includes(searchTerm);
    
    const matchesCollege = filterCollege === 'all' || student.college_id === parseInt(filterCollege);
    
    return matchesSearch && matchesCollege;
  });

  const handleAddStudent = () => {
    setToast({ show: true, message: 'Student added successfully!', type: 'success' });
    setIsAddModalOpen(false);
  };

  const handleViewQR = (student: Student) => {
    setSelectedStudent(student);
    setShowQRModal(true);
  };

  const columns = [
    { key: 'student_number', label: 'Student Number' },
    { 
      key: 'name', 
      label: 'Name',
      render: (student: Student) => `${student.first_name} ${student.last_name}`
    },
    { 
      key: 'college', 
      label: 'College',
      render: (student: Student) => {
        const college = mockColleges.find(c => c.id === student.college_id);
        return college?.college_code || 'N/A';
      }
    },
    { key: 'course', label: 'Course' },
    { 
      key: 'year_level', 
      label: 'Year',
      render: (student: Student) => `${student.year_level}${
        student.year_level === 1 ? 'st' : 
        student.year_level === 2 ? 'nd' : 
        student.year_level === 3 ? 'rd' : 'th'
      } Year`
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (student: Student) => (
        <StatusChip 
          status={student.status} 
          variant={student.status === 'Active' ? 'success' : 'error'} 
        />
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (student: Student) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleViewQR(student);
          }}
          className="text-[#0D3B2E] hover:underline"
        >
          <QrCode className="w-4 h-4" />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[#1A1A1A]">Students Management</h2>
          <p className="text-sm text-gray-600 mt-1">Manage student records and information</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or student number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[#EFEFEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#73A38D]"
          />
        </div>
        <Select
          value={filterCollege}
          onChange={(e) => setFilterCollege(e.target.value)}
          options={[
            { value: 'all', label: 'All Colleges' },
            ...mockColleges.map(c => ({ value: c.id.toString(), label: c.college_code }))
          ]}
          className="w-48"
        />
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={filteredStudents}
        onRowClick={(student) => onViewStudent(student.id)}
      />

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Student"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddStudent}>
              Add Student
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <Input label="Student Number" placeholder="2024-0001" required />
          <Input label="Email" type="email" placeholder="student@csu.edu.ph" required />
          <Input label="First Name" placeholder="Juan" required />
          <Input label="Last Name" placeholder="Dela Cruz" required />
          <Select
            label="College"
            options={mockColleges.map(c => ({ value: c.id.toString(), label: c.college_name }))}
            required
          />
          <Input label="Course" placeholder="BS Computer Science" required />
          <Select
            label="Year Level"
            options={[
              { value: '1', label: '1st Year' },
              { value: '2', label: '2nd Year' },
              { value: '3', label: '3rd Year' },
              { value: '4', label: '4th Year' },
            ]}
            required
          />
          <Select
            label="Status"
            options={[
              { value: 'Active', label: 'Active' },
              { value: 'Inactive', label: 'Inactive' },
            ]}
            required
          />
        </div>
      </Modal>

      {/* QR Code Modal */}
      <Modal
        isOpen={showQRModal}
        onClose={() => setShowQRModal(false)}
        title="Student QR Code"
        size="sm"
      >
        {selectedStudent && (
          <div className="text-center">
            <div className="w-64 h-64 bg-[#EFEFEF] rounded-lg mx-auto mb-4 flex items-center justify-center">
              <div className="text-center">
                <QrCode className="w-32 h-32 text-[#0D3B2E] mx-auto mb-2" />
                <p className="text-sm text-gray-600">QR Code Placeholder</p>
              </div>
            </div>
            <p className="text-[#1A1A1A] mb-1">
              {selectedStudent.first_name} {selectedStudent.last_name}
            </p>
            <p className="text-sm text-gray-600">{selectedStudent.student_number}</p>
            <p className="text-xs text-gray-500 mt-2">{selectedStudent.qr_code_data}</p>
          </div>
        )}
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
