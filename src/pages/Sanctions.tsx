import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Select, Textarea } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { Drawer } from '../components/ui/Drawer';
import { Card } from '../components/ui/Card';
import { Toast } from '../components/ui/Toast';
import { mockSanctions, mockViolationTypes, Sanction } from '../data/mockData';

export function Sanctions() {
  const [sanctions] = useState<Sanction[]>(mockSanctions);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedSanction, setSelectedSanction] = useState<Sanction | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as const });

  const filteredSanctions = sanctions.filter(sanction => {
    const violationType = mockViolationTypes.find(vt => vt.id === sanction.violation_type_id);
    const typeName = violationType?.name || '';
    return typeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           sanction.description.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleAddSanction = () => {
    setToast({ show: true, message: 'Sanction added successfully!', type: 'success' });
    setIsAddModalOpen(false);
  };

  const handleViewSanction = (sanction: Sanction) => {
    setSelectedSanction(sanction);
    setIsDrawerOpen(true);
  };

  const columns = [
    {
      key: 'violation_type',
      label: 'Violation Type',
      render: (sanction: Sanction) => {
        const type = mockViolationTypes.find(vt => vt.id === sanction.violation_type_id);
        return type?.name || 'N/A';
      }
    },
    { key: 'description', label: 'Sanction Description' },
    {
      key: 'penalty_points',
      label: 'Penalty Points',
      render: (sanction: Sanction) => (
        <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-sm">
          {sanction.penalty_points} pts
        </span>
      )
    },
    {
      key: 'sanction_level',
      label: 'Level',
      render: (sanction: Sanction) => (
        <span className="px-2.5 py-0.5 rounded-full bg-[#0D3B2E] text-white text-sm">
          Level {sanction.sanction_level}
        </span>
      )
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[#1A1A1A]">Sanctions Management</h2>
          <p className="text-sm text-gray-600 mt-1">Define penalties and consequences for violations</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Sanction
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search sanctions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-[#EFEFEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#73A38D]"
        />
      </div>

      {/* Table */}
      <Table columns={columns} data={filteredSanctions} onRowClick={handleViewSanction} />

      {/* Add Sanction Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Sanction"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddSanction}>
              Add Sanction
            </Button>
          </>
        }
      >
        <div className="space-y-4">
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
          <Textarea
            label="Sanction Description"
            placeholder="Describe the penalty or consequence..."
            rows={4}
            required
          />
          <Input
            type="number"
            label="Penalty Points"
            placeholder="e.g., 10"
            min="1"
            required
          />
          <Select
            label="Sanction Level"
            options={[
              { value: '', label: 'Select Level' },
              { value: '1', label: 'Level 1 - Warning' },
              { value: '2', label: 'Level 2 - Minor Penalty' },
              { value: '3', label: 'Level 3 - Moderate Penalty' },
              { value: '4', label: 'Level 4 - Major Penalty' },
              { value: '5', label: 'Level 5 - Severe Penalty' },
            ]}
            required
          />
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Tip:</strong> Higher sanction levels indicate more severe penalties. 
              Ensure the penalty points and level match the violation severity.
            </p>
          </div>
        </div>
      </Modal>

      {/* Sanction Details Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Sanction Details"
      >
        {selectedSanction && (
          <div className="space-y-6">
            <Card>
              <h4 className="text-[#1A1A1A] mb-4">Sanction Information</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600">Violation Type</p>
                  <p className="text-[#1A1A1A]">
                    {mockViolationTypes.find(vt => vt.id === selectedSanction.violation_type_id)?.name || 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Description</p>
                  <p className="text-[#1A1A1A]">{selectedSanction.description}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Penalty Points</p>
                  <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-sm">
                    {selectedSanction.penalty_points} points
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Sanction Level</p>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0D3B2E] text-white text-sm">
                    Level {selectedSanction.sanction_level}
                  </span>
                </div>
              </div>
            </Card>

            <Card>
              <h4 className="text-[#1A1A1A] mb-4">Violation Type Details</h4>
              {(() => {
                const type = mockViolationTypes.find(vt => vt.id === selectedSanction.violation_type_id);
                return type ? (
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600">Category</p>
                      <p className="text-[#1A1A1A]">{type.category}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Severity Level</p>
                      <p className="text-[#1A1A1A]">{type.severity_level}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Description</p>
                      <p className="text-[#1A1A1A]">{type.description}</p>
                    </div>
                  </div>
                ) : <p>Type details not found</p>;
              })()}
            </Card>

            <div className="flex gap-3">
              <Button className="flex-1">Edit Sanction</Button>
              <Button variant="danger" className="flex-1">Delete</Button>
            </div>
          </div>
        )}
      </Drawer>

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
