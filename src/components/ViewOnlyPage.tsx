import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface ViewOnlyColumn {
  key: string;
  label: string;
  render?: (item: any) => React.ReactNode;
}

interface ViewOnlyPageProps {
  title: string;
  data: any[];
  columns: ViewOnlyColumn[];
  primaryKey?: string;
}

export function ViewOnlyPage({
  title,
  data,
  columns,
  primaryKey = 'id'
}: ViewOnlyPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Filter data based on search query
  const filteredData = data.filter(item => {
    const searchLower = searchQuery.toLowerCase();
    return columns.some(column => {
      const value = item[column.key];
      if (typeof value === 'string') {
        return value.toLowerCase().includes(searchLower);
      }
      return false;
    });
  });

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#F7F7F7] via-white to-[#E8F5F0]">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 sm:mb-8"
        >
          <h2 className="text-[#0A3D2E] mb-2 text-xl sm:text-2xl">{title}</h2>
          <p className="text-[var(--gray-600)] text-sm sm:text-base">View all records</p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-5 sm:mb-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--gray-400)]" strokeWidth={2} />
            <input
              type="text"
              placeholder={`Search ${title.toLowerCase()}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 sm:py-3.5 bg-white border border-[var(--gray-200)] rounded-2xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#73A38D] focus:border-transparent transition-all"
            />
          </div>
        </motion.div>

        {/* Data Cards - Mobile Optimized */}
        <div className="space-y-3 sm:space-y-4">
          {filteredData.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 text-center border border-[var(--gray-200)] shadow-sm"
            >
              <p className="text-[var(--gray-500)] text-sm sm:text-base">No records found</p>
            </motion.div>
          ) : (
            filteredData.map((item, index) => (
              <motion.div
                key={item[primaryKey]}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-[var(--gray-200)] shadow-sm overflow-hidden hover:shadow-md transition-all duration-300"
              >
                <div className="p-4 sm:p-5">
                  {/* Card Content - Stacked Layout */}
                  <div className="space-y-3">
                    {columns.map((column, colIndex) => (
                      <div
                        key={column.key}
                        className={`flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 ${
                          colIndex !== columns.length - 1 ? 'pb-3 border-b border-[var(--gray-100)]' : ''
                        }`}
                      >
                        <span className="text-[var(--gray-600)] text-xs sm:text-sm flex-shrink-0 sm:w-32">
                          {column.label}
                        </span>
                        <div className="text-[#0A3D2E] text-sm sm:text-base flex-1 text-left sm:text-right break-words">
                          {column.render ? column.render(item) : item[column.key]}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* View Details Button */}
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] text-white rounded-xl text-sm hover:shadow-lg transition-all duration-300"
                  >
                    <Eye className="w-4 h-4" strokeWidth={2} />
                    <span>View Details</span>
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Total Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 text-center"
        >
          <p className="text-sm text-[var(--gray-500)]">
            Showing {filteredData.length} of {data.length} {title.toLowerCase()}
          </p>
        </motion.div>
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] px-5 sm:px-6 py-4 sm:py-5 border-b border-[var(--gray-200)] rounded-t-3xl">
              <div className="flex items-center justify-between">
                <h3 className="text-white text-base sm:text-lg">Detail View</h3>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <span className="text-white text-xl">&times;</span>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-6">
              <div className="space-y-4">
                {columns.map((column) => (
                  <div
                    key={column.key}
                    className="flex flex-col gap-2 pb-4 border-b border-[var(--gray-100)] last:border-0"
                  >
                    <span className="text-[var(--gray-600)] text-xs sm:text-sm">
                      {column.label}
                    </span>
                    <div className="text-[#0A3D2E] text-sm sm:text-base break-words">
                      {column.render ? column.render(selectedItem) : selectedItem[column.key]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white px-5 sm:px-6 py-4 border-t border-[var(--gray-200)] rounded-b-3xl">
              <button
                onClick={() => setSelectedItem(null)}
                className="w-full px-6 py-3 bg-[var(--gray-100)] hover:bg-[var(--gray-200)] text-[#0A3D2E] rounded-2xl transition-colors text-sm sm:text-base"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
