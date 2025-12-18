import { useState } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Select, Textarea } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { Card } from '../components/ui/Card';
import { StatusChip } from '../components/ui/StatusChip';
import { Toast } from '../components/ui/Toast';
import { mockViolationTypes, ViolationType } from '../data/mockData';

export function ViolationTypes() {
  const [violationTypes] = useState<ViolationType[]>(mockViolationTypes);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<ViolationType | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as const });

  const categories = [...new Set(violationTypes.map(vt => vt.category))];

  const filteredTypes = violationTypes.filter(type => {
    const matchesSearch = type.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || type.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddType = () => {
    setToast({ show: true, message: 'Violation type added successfully!', type: 'success' });
    setIsAddModalOpen(false);
  };

  const handleViewType = (type: ViolationType) => {
    setSelectedType(type);
    setIsViewModalOpen(true);
  };

  const columns = [
    { key: 'name', label: 'Violation Name' },
    { key: 'category', label: 'Category' },
    {
      key: 'severity_level',
      label: 'Severity',
      render: (type: ViolationType) => (
        <StatusChip
          status={type.severity_level}
          variant={
            type.severity_level === 'Critical' ? 'error' :
            type.severity_level === 'Major' ? 'warning' :
            type.severity_level === 'Moderate' ? 'info' :
            'default'
          }
        />
      )
    },
    { key: 'description', label: 'Description' },
    {
      key: 'actions',
      label: 'Actions',
      render: (type: ViolationType) => (
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewType(type);
            }}
            className="text-[#0D3B2E] hover:underline"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (confirm('Are you sure you want to delete this violation type?')) {
                setToast({ show: true, message: 'Violation type deleted!', type: 'success' });
              }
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
          <h2 className="text-[#1A1A1A]">Violation Types</h2>
          <p className="text-sm text-gray-600 mt-1">Manage violation categories and severity levels</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Violation Type
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search violation types..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[#EFEFEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#73A38D]"
          />
        </div>
        <Select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          options={[
            { value: 'all', label: 'All Categories' },
            ...categories.map(c => ({ value: c, label: c }))
          ]}
          className="w-48"
        />
      </div>

      {/* Table */}
      <Table columns={columns} data={filteredTypes} onRowClick={handleViewType} />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Violation Type"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddType}>
              Add Violation Type
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Violation Name"
            placeholder="e.g., Dress Code Violation"
            required
          />
          <Input
            label="Category"
            placeholder="e.g., Conduct"
            required
          />
          <Select
            label="Severity Level"
            options={[
              { value: '', label: 'Select Severity' },
              { value: 'Minor', label: 'Minor' },
              { value: 'Moderate', label: 'Moderate' },
              { value: 'Major', label: 'Major' },
              { value: 'Critical', label: 'Critical' },
            ]}
            required
          />
          <Textarea
            label="Description"
            placeholder="Describe this violation type..."
            rows={4}
            required
          />
        </div>
      </Modal>

      {/* View Details Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Violation Type Details"
        size="md"
      >
        {selectedType && (
          <div className="space-y-4">
            <Card padding="sm">
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600">Name</p>
                  <p className="text-[#1A1A1A]">{selectedType.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Category</p>
                  <p className="text-[#1A1A1A]">{selectedType.category}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Severity Level</p>
                  <StatusChip
                    status={selectedType.severity_level}
                    variant={
                      selectedType.severity_level === 'Critical' ? 'error' :
                      selectedType.severity_level === 'Major' ? 'warning' :
                      selectedType.severity_level === 'Moderate' ? 'info' :
                      'default'
                    }
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Description</p>
                  <p className="text-[#1A1A1A]">{selectedType.description}</p>
                </div>
              </div>
            </Card>
            <div className="flex gap-3">
              <Button className="flex-1">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button variant="danger" className="flex-1">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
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
