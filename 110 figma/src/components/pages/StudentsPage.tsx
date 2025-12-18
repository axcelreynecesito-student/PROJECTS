import React, { useState } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Select } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Drawer } from '../ui/Drawer';
import { StatusChip } from '../ui/StatusChip';
import { Plus, Search, Eye, Edit, Trash2, Mail, Phone } from 'lucide-react';
import { mockStudents, mockColleges, Student } from '../../data/mockData';

interface StudentsPageProps {
  onShowToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function StudentsPage({ onShowToast }: StudentsPageProps) {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCollege, setFilterCollege] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const [formData, setFormData] = useState({
    studentNumber: '',
    firstName: '',
    lastName: '',
    middleName: '',
    college: '',
    program: '',
    yearLevel: '1',
    email: '',
    contactNumber: '',
    status: 'active'
  });

  const handleAddStudent = () => {
    const newStudent: Student = {
      id: `s${students.length + 1}`,
      ...formData,
      yearLevel: parseInt(formData.yearLevel),
      violationCount: 0
    } as Student;
    
    setStudents([...students, newStudent]);
    setIsAddModalOpen(false);
    onShowToast('Student added successfully!', 'success');
    resetForm();
  };

  const handleEditStudent = () => {
    if (!selectedStudent) return;
    
    setStudents(students.map(s => 
      s.id === selectedStudent.id 
        ? { ...s, ...formData, yearLevel: parseInt(formData.yearLevel) } 
        : s
    ));
    setIsEditModalOpen(false);
    onShowToast('Student updated successfully!', 'success');
    resetForm();
  };

  const handleDeleteStudent = (student: Student) => {
    if (confirm(`Are you sure you want to delete ${student.firstName} ${student.lastName}?`)) {
      setStudents(students.filter(s => s.id !== student.id));
      onShowToast('Student deleted successfully!', 'success');
    }
  };

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setIsDrawerOpen(true);
  };

  const openEditModal = (student: Student) => {
    setSelectedStudent(student);
    setFormData({
      studentNumber: student.studentNumber,
      firstName: student.firstName,
      lastName: student.lastName,
      middleName: student.middleName || '',
      college: student.college,
      program: student.program,
      yearLevel: student.yearLevel.toString(),
      email: student.email,
      contactNumber: student.contactNumber,
      status: student.status
    });
    setIsEditModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      studentNumber: '',
      firstName: '',
      lastName: '',
      middleName: '',
      college: '',
      program: '',
      yearLevel: '1',
      email: '',
      contactNumber: '',
      status: 'active'
    });
    setSelectedStudent(null);
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCollege = filterCollege === 'all' || student.college === filterCollege;
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    
    return matchesSearch && matchesCollege && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <Card>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--gray-400)]" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-[var(--gray-300)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--csu-light-green)] w-full"
                />
              </div>
            </div>
            <Select
              value={filterCollege}
              onChange={(e) => setFilterCollege(e.target.value)}
              options={[
                { value: 'all', label: 'All Colleges' },
                ...mockColleges.map(c => ({ value: c.code, label: c.code }))
              ]}
            />
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
                { value: 'graduated', label: 'Graduated' },
                { value: 'suspended', label: 'Suspended' }
              ]}
            />
            <Button icon={<Plus className="w-5 h-5" />} onClick={() => setIsAddModalOpen(true)}>
              Add Student
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--gray-50)] border-b border-[var(--gray-200)]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Student Number</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Name</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">College</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Program</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Year Level</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Violations</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Status</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--gray-200)]">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-[var(--gray-50)] transition-colors">
                    <td className="px-6 py-4 text-sm text-[var(--gray-900)]">{student.studentNumber}</td>
                    <td className="px-6 py-4 text-sm text-[var(--gray-900)]">
                      {student.firstName} {student.lastName}
                    </td>
                    <td className="px-6 py-4 text-sm text-[var(--gray-700)]">{student.college}</td>
                    <td className="px-6 py-4 text-sm text-[var(--gray-700)]">{student.program}</td>
                    <td className="px-6 py-4 text-sm text-[var(--gray-700)]">{student.yearLevel}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full ${
                        student.violationCount === 0 ? 'bg-green-100 text-green-800' :
                        student.violationCount <= 2 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {student.violationCount}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusChip status={student.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewStudent(student)}
                          className="p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4 text-[var(--csu-deep-green)]" />
                        </button>
                        <button
                          onClick={() => openEditModal(student)}
                          className="p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteStudent(student)}
                          className="p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[var(--gray-500)]">No students found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          resetForm();
        }}
        title="Add New Student"
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddStudent}>Add Student</Button>
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Student Number"
            value={formData.studentNumber}
            onChange={(e) => setFormData({ ...formData, studentNumber: e.target.value })}
            required
          />
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'graduated', label: 'Graduated' },
              { value: 'suspended', label: 'Suspended' }
            ]}
          />
          <Input
            label="First Name"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            required
          />
          <Input
            label="Last Name"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            required
          />
          <Input
            label="Middle Name"
            value={formData.middleName}
            onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
          />
          <Select
            label="College"
            value={formData.college}
            onChange={(e) => setFormData({ ...formData, college: e.target.value })}
            options={[
              { value: '', label: 'Select College' },
              ...mockColleges.map(c => ({ value: c.code, label: `${c.code} - ${c.name}` }))
            ]}
            required
          />
          <div className="col-span-2">
            <Input
              label="Program"
              value={formData.program}
              onChange={(e) => setFormData({ ...formData, program: e.target.value })}
              required
            />
          </div>
          <Select
            label="Year Level"
            value={formData.yearLevel}
            onChange={(e) => setFormData({ ...formData, yearLevel: e.target.value })}
            options={[
              { value: '1', label: '1st Year' },
              { value: '2', label: '2nd Year' },
              { value: '3', label: '3rd Year' },
              { value: '4', label: '4th Year' }
            ]}
            required
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <div className="col-span-2">
            <Input
              label="Contact Number"
              value={formData.contactNumber}
              onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
              required
            />
          </div>
        </div>
      </Modal>

      {/* Edit Student Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          resetForm();
        }}
        title="Edit Student"
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditStudent}>Save Changes</Button>
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Student Number"
            value={formData.studentNumber}
            onChange={(e) => setFormData({ ...formData, studentNumber: e.target.value })}
            required
          />
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'graduated', label: 'Graduated' },
              { value: 'suspended', label: 'Suspended' }
            ]}
          />
          <Input
            label="First Name"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            required
          />
          <Input
            label="Last Name"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            required
          />
          <Input
            label="Middle Name"
            value={formData.middleName}
            onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
          />
          <Select
            label="College"
            value={formData.college}
            onChange={(e) => setFormData({ ...formData, college: e.target.value })}
            options={[
              { value: '', label: 'Select College' },
              ...mockColleges.map(c => ({ value: c.code, label: `${c.code} - ${c.name}` }))
            ]}
            required
          />
          <div className="col-span-2">
            <Input
              label="Program"
              value={formData.program}
              onChange={(e) => setFormData({ ...formData, program: e.target.value })}
              required
            />
          </div>
          <Select
            label="Year Level"
            value={formData.yearLevel}
            onChange={(e) => setFormData({ ...formData, yearLevel: e.target.value })}
            options={[
              { value: '1', label: '1st Year' },
              { value: '2', label: '2nd Year' },
              { value: '3', label: '3rd Year' },
              { value: '4', label: '4th Year' }
            ]}
            required
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <div className="col-span-2">
            <Input
              label="Contact Number"
              value={formData.contactNumber}
              onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
              required
            />
          </div>
        </div>
      </Modal>

      {/* View Student Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Student Details"
      >
        {selectedStudent && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-[var(--gray-200)]">
              <div className="w-16 h-16 rounded-full bg-[var(--csu-gold)] flex items-center justify-center">
                <span className="text-2xl text-[var(--csu-deep-green)]">
                  {selectedStudent.firstName[0]}{selectedStudent.lastName[0]}
                </span>
              </div>
              <div>
                <h3>{selectedStudent.firstName} {selectedStudent.lastName}</h3>
                <p className="text-[var(--gray-600)]">{selectedStudent.studentNumber}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Status</p>
                <StatusChip status={selectedStudent.status} />
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">College</p>
                <p className="text-[var(--gray-900)]">{selectedStudent.college}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Program</p>
                <p className="text-[var(--gray-900)]">{selectedStudent.program}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Year Level</p>
                <p className="text-[var(--gray-900)]">{selectedStudent.yearLevel}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Email</p>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[var(--gray-500)]" />
                  <p className="text-[var(--gray-900)]">{selectedStudent.email}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Contact Number</p>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[var(--gray-500)]" />
                  <p className="text-[var(--gray-900)]">{selectedStudent.contactNumber}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Violation Count</p>
                <span className={`inline-block px-3 py-1 rounded-full ${
                  selectedStudent.violationCount === 0 ? 'bg-green-100 text-green-800' :
                  selectedStudent.violationCount <= 2 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {selectedStudent.violationCount} violation{selectedStudent.violationCount !== 1 ? 's' : ''}
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--gray-200)]">
              <Button 
                variant="primary" 
                className="w-full"
                onClick={() => {
                  setIsDrawerOpen(false);
                  openEditModal(selectedStudent);
                }}
              >
                Edit Student
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
