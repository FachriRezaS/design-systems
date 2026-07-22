import * as React from 'react';
import { cn } from '../../utils/cn';
import { UploadCloud, File, X } from 'lucide-react';

export interface UploadProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onFileSelect: (files: File[]) => void;
  multiple?: boolean;
  accept?: string;
}

export const Upload = React.forwardRef<HTMLInputElement, UploadProps>(
  ({ className, onFileSelect, multiple = false, accept, ...props }, ref) => {
    const [isDragging, setIsDragging] = React.useState(false);
    const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);
    const inputRef = React.useRef<HTMLInputElement | null>(null);

    const handleDrag = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === 'dragenter' || e.type === 'dragover') {
        setIsDragging(true);
      } else if (e.type === 'dragleave') {
        setIsDragging(false);
      }
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      
      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        processFiles(files);
      }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files ? Array.from(e.target.files) : [];
      if (files.length > 0) {
        processFiles(files);
      }
    };

    const processFiles = (files: File[]) => {
      const validFiles = multiple ? files : [files[0]];
      setSelectedFiles(validFiles);
      onFileSelect(validFiles);
    };

    const removeFile = (indexToRemove: number) => {
      const newFiles = selectedFiles.filter((_, i) => i !== indexToRemove);
      setSelectedFiles(newFiles);
      onFileSelect(newFiles);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    };

    return (
      <div className={cn("w-full", className)}>
        <div
          className={cn(
            "relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-xl cursor-pointer transition-colors duration-200 ease-in-out bg-gray-50/50 hover:bg-gray-100",
            isDragging ? "border-primary-500 bg-primary-50" : "border-gray-300"
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadCloud className={cn("w-10 h-10 mb-3", isDragging ? "text-primary-500" : "text-gray-400")} />
            <p className="mb-2 text-sm text-gray-500">
              <span className="font-semibold text-primary-600">Click to upload</span> or drag and drop
            </p>
            {accept && <p className="text-xs text-gray-400">Accepted files: {accept}</p>}
          </div>
          <input
            ref={(e) => {
              inputRef.current = e;
              if (typeof ref === 'function') ref(e);
              else if (ref) ref.current = e;
            }}
            type="file"
            className="hidden"
            multiple={multiple}
            accept={accept}
            onChange={handleChange}
            {...props}
          />
        </div>
        
        {/* File List */}
        {selectedFiles.length > 0 && (
          <div className="mt-4 space-y-2">
            {selectedFiles.map((file, idx) => (
              <div key={`${file.name}-${idx}`} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                <div className="flex items-center space-x-3">
                  <File className="w-5 h-5 text-primary-500" />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{file.name}</span>
                    <span className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="p-1 text-gray-400 transition-colors hover:text-red-500 focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);
Upload.displayName = 'Upload';
