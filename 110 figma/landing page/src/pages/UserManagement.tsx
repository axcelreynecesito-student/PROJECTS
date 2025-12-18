import { useState } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Select } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { StatusChip } from '../components/ui/StatusChip';
import { Toast } from '../components/ui/Toast';
import { mockUsers, User } from '../data/mockData';

export function UserManagement() {
  const [users] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as const });

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = () => {
    setToast({ show: true, message: 'User added successfully!', type: 'success' });
    setIsAddModalOpen(false);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  const handleUpdateUser = () => {
    setToast({ show: true, message: 'User updated successfully!', type: 'success' });
    setIsEditModalOpen(false);
  };

  const handleDeleteUser = (user: User) => {
    if (confirm(`Are you sure you want to delete user ${user.name}?`)) {
      setToast({ show: true, message: 'User deleted successfully!', type: 'success' });
    }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    {
      key: 'role',
      label: 'Role',
      render: (user: User) => (
        <StatusChip
          status={user.role}
          variant={user.role === 'Admin' ? 'error' : 'info'}
        />
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (user: User) => (
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEditUser(user);
            }}
            className="text-[#0D3B2E] hover:underline"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteUser(user);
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
          <h2 className="text-[#1A1A1A]">User Management</h2>
          <p className="text-sm text-gray-600 mt-1">Manage system users and permissions</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[#EFEFEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#73A38D]"
          />
        </div>
        <Select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          options={[
            { value: 'all', label: 'All Roles' },
            { value: 'Admin', label: 'Admin' },
            { value: 'Staff', label: 'Staff' },
          ]}
          className="w-48"
        />
      </div>

      {/* Table */}
      <Table columns={columns} data={filteredUsers} />

      {/* Add User Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New User"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddUser}>
              Add User
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Enter full name"
            required
          />
          <Input
            type="email"
            label="Email Address"
            placeholder="user@csu.edu.ph"
            required
          />
          <Select
            label="Role"
            options={[
              { value: '', label: 'Select Role' },
              { value: 'Admin', label: 'Admin' },
              { value: 'Staff', label: 'Staff' },
            ]}
            required
          />
          <Input
            type="password"
            label="Password"
            placeholder="Enter password"
            required
          />
          <Input
            type="password"
            label="Confirm Password"
            placeholder="Re-enter password"
            required
          />
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Admin users have full access to all system features. 
              Staff users have limited permissions.
            </p>
          </div>
        </div>
      </Modal>

      {/* Edit User Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit User"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateUser}>
              Update User
            </Button>
          </>
        }
      >
        {selectedUser && (
          <div className="space-y-4">
            <Input
              label="Full Name"
              defaultValue={selectedUser.name}
              required
            />
            <Input
              type="email"
              label="Email Address"
              defaultValue={selectedUser.email}
              required
            />
            <Select
              label="Role"
              options={[
                { value: 'Admin', label: 'Admin' },
                { value: 'Staff', label: 'Staff' },
              ]}
              defaultValue={selectedUser.role}
              required
            />
            <div className="border-t border-[#EFEFEF] pt-4 mt-4">
              <p className="text-sm text-gray-600 mb-3">Change Password (optional)</p>
              <Input
                type="password"
                label="New Password"
                placeholder="Leave blank to keep current password"
              />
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
