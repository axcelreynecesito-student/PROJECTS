import React, { useState } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Select } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { StatusChip } from '../ui/StatusChip';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';

interface Column {
  key: string;
  label: string;
  render?: (item: any) => React.ReactNode;
}

interface Field {
  key: string;
  label: string;
  type: 'text' | 'email' | 'select';
  required?: boolean;
  options?: { value: string; label: string }[];
}

interface SimpleCRUDPageProps {
  title: string;
  data: any[];
  columns: Column[];
  fields: Field[];
  onAdd: (data: any) => void;
  onEdit: (id: string, data: any) => void;
  onDelete: (id: string) => void;
  onShowToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function SimpleCRUDPage({
  title,
  data,
  columns,
  fields,
  onAdd,
  onEdit,
  onDelete,
  onShowToast
}: SimpleCRUDPageProps) {
  const [items, setItems] = useState(data);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState<any>({});

  const handleAdd = () => {
    const newItem = { id: `new_${items.length + 1}`, ...formData };
    onAdd(newItem);
    setItems([...items, newItem]);
    setIsAddModalOpen(false);
    onShowToast(`${title} added successfully!`, 'success');
    resetForm();
  };

  const handleEdit = () => {
    if (!selectedItem) return;
    onEdit(selectedItem.id, formData);
    setItems(items.map(item => item.id === selectedItem.id ? { ...item, ...formData } : item));
    setIsEditModalOpen(false);
    onShowToast(`${title} updated successfully!`, 'success');
    resetForm();
  };

  const handleDelete = (item: any) => {
    if (confirm(`Are you sure you want to delete this ${title.toLowerCase()}?`)) {
      onDelete(item.id);
      setItems(items.filter(i => i.id !== item.id));
      onShowToast(`${title} deleted successfully!`, 'success');
    }
  };

  const openEditModal = (item: any) => {
    setSelectedItem(item);
    const data: any = {};
    fields.forEach(field => {
      data[field.key] = item[field.key] || '';
    });
    setFormData(data);
    setIsEditModalOpen(true);
  };

  const resetForm = () => {
    const data: any = {};
    fields.forEach(field => {
      data[field.key] = '';
    });
    setFormData(data);
    setSelectedItem(null);
  };

  const filteredItems = items.filter(item => {
    const searchableText = Object.values(item).join(' ').toLowerCase();
    return searchableText.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--gray-400)]" />
                <input
                  type="text"
                  placeholder={`Search ${title.toLowerCase()}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-[var(--gray-300)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--csu-light-green)] w-full"
                />
              </div>
            </div>
            <Button icon={<Plus className="w-5 h-5" />} onClick={() => setIsAddModalOpen(true)}>
              Add {title}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--gray-50)] border-b border-[var(--gray-200)]">
                <tr>
                  {columns.map(col => (
                    <th key={col.key} className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">
                      {col.label}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--gray-200)]">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-[var(--gray-50)] transition-colors">
                    {columns.map(col => (
                      <td key={col.key} className="px-6 py-4 text-sm text-[var(--gray-900)]">
                        {col.render ? col.render(item) : item[col.key]}
                      </td>
                    ))}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDelete(item)}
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
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[var(--gray-500)]">No {title.toLowerCase()} found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isAddModalOpen || isEditModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setIsEditModalOpen(false);
          resetForm();
        }}
        title={`${isEditModalOpen ? 'Edit' : 'Add'} ${title}`}
        size="md"
        footer={
          <div className="flex gap-3 justify-end">
            <Button 
              variant="ghost" 
              onClick={() => {
                setIsAddModalOpen(false);
                setIsEditModalOpen(false);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button onClick={isEditModalOpen ? handleEdit : handleAdd}>
              {isEditModalOpen ? 'Save Changes' : `Add ${title}`}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          {fields.map(field => {
            if (field.type === 'select' && field.options) {
              return (
                <Select
                  key={field.key}
                  label={field.label}
                  value={formData[field.key] || ''}
                  onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  options={field.options}
                  required={field.required}
                />
              );
            }
            return (
              <Input
                key={field.key}
                label={field.label}
                type={field.type}
                value={formData[field.key] || ''}
                onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                required={field.required}
              />
            );
          })}
        </div>
      </Modal>
    </div>
  );
}
