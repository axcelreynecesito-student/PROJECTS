import React, { useState } from 'react';
import { Search, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MinimalViewColumn {
  key: string;
  label: string;
  render?: (item: any) => React.ReactNode;
}

interface MinimalViewPageProps {
  title: string;
  data: any[];
  primaryField: string; // The single field to show in list view
  primaryLabel?: string; // Optional label for the primary field
  columns: MinimalViewColumn[]; // All fields for detail view
  primaryKey?: string;
  getSecondaryText?: (item: any) => string; // Optional secondary text
  icon?: React.ComponentType<{ className?: string }>;
  highlightItemId?: string | null; // ID of the item to highlight with animation
}

export function MinimalViewPage({
  title,
  data,
  primaryField,
  primaryLabel,
  columns,
  primaryKey = 'id',
  getSecondaryText,
  icon: Icon,
  highlightItemId
}: MinimalViewPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Filter data based on search query
  const filteredData = data.filter(item => {
    const searchLower = searchQuery.toLowerCase();
    const primaryValue = item[primaryField];
    if (typeof primaryValue === 'string') {
      return primaryValue.toLowerCase().includes(searchLower);
    }
    // Also search in other fields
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
          <p className="text-[var(--gray-600)] text-sm sm:text-base">
            {filteredData.length} {filteredData.length === 1 ? 'record' : 'records'}
          </p>
          
          {/* Real-time Update Annotation */}
          {highlightItemId && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/5 border border-[#10B981]/30 rounded-2xl"
            >
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                    className="text-white text-xs"
                  >
                    ✓
                  </motion.span>
                </div>
                <div className="flex-1">
                  <p className="text-[#0A3D2E] text-xs sm:text-sm">
                    <span className="font-medium">Real-time update:</span> This list updates live as soon as a violation is recorded. The newest entry appears at the top with a highlight animation.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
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
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-[var(--gray-200)] rounded-2xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#73A38D] focus:border-transparent transition-all shadow-sm"
            />
          </div>
        </motion.div>

        {/* Minimal List View - Grid on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {filteredData.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full bg-white rounded-2xl p-12 text-center border border-[var(--gray-200)] shadow-sm"
            >
              <p className="text-[var(--gray-500)] text-sm sm:text-base">No records found</p>
            </motion.div>
          ) : (
            filteredData.map((item, index) => {
              const isHighlighted = highlightItemId && item[primaryKey] === highlightItemId;
              
              return (
                <motion.div
                  key={item[primaryKey]}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    scale: isHighlighted ? [1, 1.02, 1] : 1
                  }}
                  transition={{ 
                    duration: 0.3, 
                    delay: index * 0.03,
                    scale: {
                      duration: 0.6,
                      repeat: isHighlighted ? 2 : 0,
                      repeatType: 'reverse'
                    }
                  }}
                  className={`
                    bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group relative
                    ${isHighlighted 
                      ? 'border-[#10B981] shadow-lg shadow-[#10B981]/20' 
                      : 'border-[var(--gray-200)]'
                    }
                  `}
                >
                  {/* Highlight Indicator - Animated Glow Effect */}
                  {isHighlighted && (
                    <>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.15, 0] }}
                        transition={{ duration: 1.5, repeat: 2 }}
                        className="absolute inset-0 bg-gradient-to-br from-[#10B981]/20 to-[#10B981]/5 pointer-events-none"
                      />
                      <div className="absolute top-3 right-3 z-10">
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', damping: 15, delay: 0.2 }}
                          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#10B981] flex items-center justify-center shadow-lg"
                        >
                          <motion.span
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.5, repeat: 3 }}
                            className="text-white text-xs"
                          >
                            ✓
                          </motion.span>
                        </motion.div>
                      </div>
                    </>
                  )}

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 relative z-0">
                    {/* Icon (if provided) */}
                    {Icon && (
                      <div className="mb-3 sm:mb-4">
                        <div className={`
                          w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all duration-300
                          ${isHighlighted 
                            ? 'bg-gradient-to-br from-[#10B981] to-[#059669]' 
                            : 'bg-gradient-to-br from-[#E8F5F0] to-[#73A38D]/10'
                          }
                        `}>
                          <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isHighlighted ? 'text-white' : 'text-[#0A3D2E]'}`} />
                        </div>
                      </div>
                    )}

                    {/* Primary Field - Main Display */}
                    <div className="mb-3 sm:mb-4">
                      <h3 className="text-[#0A3D2E] text-base sm:text-lg leading-tight break-words">
                        {item[primaryField]}
                      </h3>
                      {getSecondaryText && (
                        <p className="text-xs sm:text-sm text-[var(--gray-500)] mt-1">
                          {getSecondaryText(item)}
                        </p>
                      )}
                    </div>

                    {/* View Details Button */}
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="w-full flex items-center justify-between px-4 py-2.5 sm:py-3 bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] text-white rounded-xl text-sm hover:shadow-lg transition-all duration-300 group-hover:scale-[1.02]"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* Detail Modal - Bottom Sheet on Mobile, Centered on Desktop */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          >
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Modal Header - Gradient */}
              <div className="bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] px-5 sm:px-6 py-5 sm:py-6 flex-shrink-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1 pr-4">
                    {primaryLabel && (
                      <p className="text-[#F2C94C] text-xs sm:text-sm mb-1 uppercase tracking-wide">
                        {primaryLabel}
                      </p>
                    )}
                    <h3 className="text-white text-lg sm:text-xl leading-tight break-words">
                      {selectedItem[primaryField]}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors flex-shrink-0"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2} />
                  </button>
                </div>
              </div>

              {/* Modal Content - Scrollable */}
              <div className="flex-1 overflow-y-auto">
                <div className="p-5 sm:p-6 lg:p-8">
                  {/* Summary Section - Highlighted */}
                  <div className="bg-gradient-to-br from-[#E8F5F0] to-white rounded-2xl p-5 sm:p-6 mb-6 sm:mb-8 border border-[#73A38D]/20">
                    <h4 className="text-[#0A3D2E] mb-4 text-sm sm:text-base uppercase tracking-wide">
                      Primary Information
                    </h4>
                    <div className="space-y-4">
                      {columns.slice(0, 3).map((column, index) => (
                        <motion.div
                          key={column.key}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                        >
                          <div className="flex flex-col gap-1.5">
                            <span className="text-[var(--gray-600)] text-xs uppercase tracking-wide">
                              {column.label}
                            </span>
                            <div className="text-[#0A3D2E] text-sm sm:text-base break-words">
                              {column.render ? column.render(selectedItem) : (selectedItem[column.key] || '—')}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Additional Details Section */}
                  {columns.length > 3 && (
                    <div>
                      <h4 className="text-[#0A3D2E] mb-4 sm:mb-5 text-sm sm:text-base uppercase tracking-wide">
                        Additional Details
                      </h4>
                      <div className="space-y-5 sm:space-y-6">
                        {columns.slice(3).map((column, index) => (
                          <motion.div
                            key={column.key}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: (index + 3) * 0.05 }}
                            className="pb-5 sm:pb-6 border-b border-[var(--gray-100)] last:border-0"
                          >
                            <div className="flex flex-col gap-2">
                              <span className="text-[var(--gray-600)] text-xs sm:text-sm uppercase tracking-wide">
                                {column.label}
                              </span>
                              <div className="text-[#0A3D2E] text-sm sm:text-base break-words">
                                {column.render ? column.render(selectedItem) : (selectedItem[column.key] || '—')}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer - Sticky */}
              <div className="bg-white px-5 sm:px-6 py-4 sm:py-5 border-t border-[var(--gray-200)] flex-shrink-0">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-full px-6 py-3 sm:py-3.5 bg-[var(--gray-100)] hover:bg-[var(--gray-200)] text-[#0A3D2E] rounded-2xl transition-all duration-300 text-sm sm:text-base font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
