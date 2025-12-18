import { useState } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { Toast } from '../components/ui/Toast';
import { mockColleges, mockStudents, College } from '../data/mockData';

export function Colleges() {
  const [colleges] = useState<College[]>(mockColleges);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as const });

  const filteredColleges = colleges.filter(college =>
    college.college_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    college.college_code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddCollege = () => {
    setToast({ show: true, message: 'College added successfully!', type: 'success' });
    setIsAddModalOpen(false);
  };

  const handleEditCollege = (college: College) => {
    setSelectedCollege(college);
    setIsEditModalOpen(true);
  };

  const handleUpdateCollege = () => {
    setToast({ show: true, message: 'College updated successfully!', type: 'success' });
    setIsEditModalOpen(false);
  };

  const handleDeleteCollege = (college: College) => {
    const studentCount = mockStudents.filter(s => s.college_id === college.id).length;
    if (studentCount > 0) {
      setToast({ 
        show: true, 
        message: `Cannot delete. ${studentCount} students are enrolled in this college.`, 
        type: 'error' 
      });
    } else if (confirm(`Are you sure you want to delete ${college.college_name}?`)) {
      setToast({ show: true, message: 'College deleted successfully!', type: 'success' });
    }
  };

  const columns = [
    { key: 'college_code', label: 'Code' },
    { key: 'college_name', label: 'College Name' },
    {
      key: 'students',
      label: 'Total Students',
      render: (college: College) => {
        const count = mockStudents.filter(s => s.college_id === college.id).length;
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-[#73A38D] text-white text-sm">
            {count} students
          </span>
        );
      }
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (college: College) => (
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEditCollege(college);
            }}
            className="text-[#0D3B2E] hover:underline"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteCollege(college);
            }}
            className="text-red-600 hover:underline"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[#1A1A1A]">Colleges Management</h2>
          <p className="text-sm text-gray-600 mt-1">Manage college departments and information</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add College
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search colleges..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-[#EFEFEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#73A38D]"
        />
      </div>

      {/* Table */}
      <Table columns={columns} data={filteredColleges} />

      {/* Add College Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New College"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddCollege}>
              Add College
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="College Code"
            placeholder="e.g., CEIT"
            required
          />
          <Input
            label="College Name"
            placeholder="e.g., College of Engineering and Information Technology"
            required
          />
        </div>
      </Modal>

      {/* Edit College Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit College"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateCollege}>
              Update College
            </Button>
          </>
        }
      >
        {selectedCollege && (
          <div className="space-y-4">
            <Input
              label="College Code"
              defaultValue={selectedCollege.college_code}
              required
            />
            <Input
              label="College Name"
              defaultValue={selectedCollege.college_name}
              required
            />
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
