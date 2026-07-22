import * as React from 'react';
import { cn } from '../../utils/cn';
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react';
import { Checkbox } from '../Checkbox';
import { Input } from '../Input';
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from '../Pagination';

export interface Column<T> {
  key: string;
  title: React.ReactNode;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

export interface DataTableProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  
  // Selection
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (selectedKeys: string[]) => void;
  
  // Sorting
  sortKey?: string;
  sortDirection?: 'asc' | 'desc' | null;
  onSort?: (key: string, direction: 'asc' | 'desc' | null) => void;
  
  // Search
  searchable?: boolean;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  
  // Pagination
  pagination?: boolean;
  page?: number;
  pageSize?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  
  // Loading
  isLoading?: boolean;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  selectable = false,
  selectedKeys: controlledSelectedKeys,
  onSelectionChange,
  sortKey: controlledSortKey,
  sortDirection: controlledSortDir,
  onSort,
  searchable = false,
  searchPlaceholder = "Search...",
  searchValue: controlledSearch,
  onSearchChange,
  pagination = false,
  page: controlledPage,
  pageSize = 10,
  totalPages: controlledTotalPages,
  onPageChange,
  isLoading = false,
  className,
  ...props
}: DataTableProps<T>) {
  // Local state for uncontrolled mode
  const [localSearch, setLocalSearch] = React.useState('');
  const [localSortKey, setLocalSortKey] = React.useState<string | null>(null);
  const [localSortDir, setLocalSortDir] = React.useState<'asc' | 'desc' | null>(null);
  const [localPage, setLocalPage] = React.useState(1);
  const [localSelected, setLocalSelected] = React.useState<Set<string>>(new Set());

  // Resolved values
  const search = controlledSearch !== undefined ? controlledSearch : localSearch;
  const sortKey = controlledSortKey !== undefined ? controlledSortKey : localSortKey;
  const sortDir = controlledSortDir !== undefined ? controlledSortDir : localSortDir;
  const page = controlledPage !== undefined ? controlledPage : localPage;
  const selected = controlledSelectedKeys !== undefined ? new Set(controlledSelectedKeys) : localSelected;

  // Handlers
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (controlledSearch === undefined) setLocalSearch(val);
    if (onSearchChange) onSearchChange(val);
    // Reset page on search
    if (controlledPage === undefined) setLocalPage(1);
  };

  const handleSort = (key: string) => {
    let newDir: 'asc' | 'desc' | null = 'asc';
    if (sortKey === key) {
      if (sortDir === 'asc') newDir = 'desc';
      else if (sortDir === 'desc') newDir = null;
    }
    
    if (controlledSortKey === undefined) {
      setLocalSortKey(newDir ? key : null);
      setLocalSortDir(newDir);
    }
    if (onSort) onSort(key, newDir);
  };

  const handleSelectAll = (checked: boolean) => {
    const newSelected = checked ? new Set(processedData.map(keyExtractor)) : new Set<string>();
    if (controlledSelectedKeys === undefined) setLocalSelected(newSelected);
    if (onSelectionChange) onSelectionChange(Array.from(newSelected));
  };

  const handleSelectRow = (key: string, checked: boolean) => {
    const newSelected = new Set(selected);
    if (checked) newSelected.add(key);
    else newSelected.delete(key);
    
    if (controlledSelectedKeys === undefined) setLocalSelected(newSelected);
    if (onSelectionChange) onSelectionChange(Array.from(newSelected));
  };

  // Processing Data (if not fully controlled externally)
  let processedData = [...data];

  // 1. Search
  if (search && onSearchChange === undefined) {
    const lowerSearch = search.toLowerCase();
    processedData = processedData.filter(item => 
      Object.values(item as any).some(val => String(val).toLowerCase().includes(lowerSearch))
    );
  }

  // 2. Sort
  if (sortKey && sortDir && onSort === undefined) {
    processedData.sort((a, b) => {
      const valA = (a as any)[sortKey];
      const valB = (b as any)[sortKey];
      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  // 3. Pagination
  const totalItems = processedData.length;
  const totalPages = controlledTotalPages !== undefined 
    ? controlledTotalPages 
    : Math.ceil(totalItems / pageSize) || 1;
    
  if (pagination && onPageChange === undefined) {
    const start = (page - 1) * pageSize;
    processedData = processedData.slice(start, start + pageSize);
  }

  const isAllSelected = processedData.length > 0 && processedData.every(item => selected.has(keyExtractor(item)));
  const isSomeSelected = processedData.some(item => selected.has(keyExtractor(item)));

  return (
    <div className={cn("flex flex-col gap-4", className)} {...props}>
      {/* Toolbar */}
      {searchable && (
        <div className="flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder={searchPlaceholder} 
              value={search} 
              onChange={handleSearch}
              className="pl-9 bg-white"
            />
          </div>
        </div>
      )}

      {/* Table Container */}
      <div className="relative w-full overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-premium">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/50 backdrop-blur-sm rounded-xl">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-primary-600" />
          </div>
        )}
        
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50/80 text-xs uppercase text-gray-700 border-b border-gray-200 backdrop-blur-md sticky top-0 z-10">
            <tr>
              {selectable && (
                <th className="px-4 py-4 w-12 text-center">
                  <Checkbox 
                    checked={isAllSelected ? true : isSomeSelected ? 'indeterminate' : false}
                    onCheckedChange={(checked) => handleSelectAll(checked === true)}
                    aria-label="Select all rows"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th 
                  key={String(col.key)} 
                  className={cn(
                    "px-6 py-4 font-semibold tracking-wider",
                    col.sortable && "cursor-pointer hover:bg-gray-100/50 select-none transition-colors"
                  )}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className="flex items-center gap-2">
                    {col.title}
                    {col.sortable && (
                      <span className="text-gray-400 flex flex-col">
                        {sortKey === col.key ? (
                          sortDir === 'asc' ? <ArrowUp className="h-3.5 w-3.5 text-primary-600" /> :
                          sortDir === 'desc' ? <ArrowDown className="h-3.5 w-3.5 text-primary-600" /> :
                          <ArrowUpDown className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowUpDown className="h-3.5 w-3.5 opacity-50 hover:opacity-100" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {processedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-6 py-12 text-center text-gray-400 italic">
                  No data available
                </td>
              </tr>
            ) : (
              processedData.map((item) => {
                const key = keyExtractor(item);
                const isSelected = selected.has(key);
                return (
                  <tr 
                    key={key} 
                    className={cn(
                      "transition-colors duration-200 group",
                      isSelected ? "bg-primary-50/50" : "hover:bg-gray-50/80"
                    )}
                  >
                    {selectable && (
                      <td className="px-4 py-4 text-center">
                        <Checkbox 
                          checked={isSelected}
                          onCheckedChange={(checked) => handleSelectRow(key, checked === true)}
                          aria-label={`Select row ${key}`}
                        />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td key={String(col.key)} className="px-6 py-4 whitespace-nowrap group-hover:text-gray-900 transition-colors">
                        {col.render ? col.render(item) : (item[col.key as keyof T] as React.ReactNode)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <div className="text-sm text-gray-500 hidden sm:block">
            Showing page {page} of {totalPages}
          </div>
          <Pagination className="w-auto mx-0">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    if (page > 1) {
                      if (controlledPage === undefined) setLocalPage(page - 1);
                      if (onPageChange) onPageChange(page - 1);
                    }
                  }}
                  className={page <= 1 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum = i + 1;
                if (totalPages > 5) {
                  // Show pages around current page
                  if (page > 3) {
                    pageNum = page - 2 + i;
                    if (pageNum > totalPages) {
                      pageNum = totalPages - 4 + i;
                    }
                  }
                }
                
                return (
                  <PaginationItem key={pageNum}>
                    <PaginationLink 
                      href="#"
                      isActive={page === pageNum}
                      onClick={(e) => {
                        e.preventDefault();
                        if (controlledPage === undefined) setLocalPage(pageNum);
                        if (onPageChange) onPageChange(pageNum);
                      }}
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              <PaginationItem>
                <PaginationNext 
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (page < totalPages) {
                      if (controlledPage === undefined) setLocalPage(page + 1);
                      if (onPageChange) onPageChange(page + 1);
                    }
                  }}
                  className={page >= totalPages ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
