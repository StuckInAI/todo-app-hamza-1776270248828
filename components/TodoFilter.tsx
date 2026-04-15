'use client';

import { FilterType } from '@/types/index';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
}

export default function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount,
}: TodoFilterProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: totalCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex gap-1">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
            filter === f.value
              ? 'bg-indigo-500 text-white shadow-sm'
              : 'text-gray-500 hover:text-indigo-500 hover:bg-indigo-50'
          }`}
        >
          {f.label}
          <span
            className={`ml-1.5 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs ${
              filter === f.value
                ? 'bg-indigo-400 text-white'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
