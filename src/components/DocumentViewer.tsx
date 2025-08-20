import React from 'react';
import { X, FileText, Calendar, Hash, Layers } from 'lucide-react';
import { Document } from '../types';

interface DocumentViewerProps {
  document: Document;
  onClose: () => void;
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({
  document,
  onClose
}) => {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Document Details</h3>
        <button
          onClick={onClose}
          className="p-1 text-gray-400 hover:text-gray-600 rounded"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex items-start gap-3 mb-4">
          <FileText className="w-8 h-8 text-red-500 mt-1" />
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-gray-900 truncate">{document.name}</h4>
            <p className="text-sm text-gray-500">{document.metadata.type.toUpperCase()}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Hash className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Pages:</span>
            <span className="font-medium">{document.metadata.pageCount}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Layers className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Size:</span>
            <span className="font-medium">{formatFileSize(document.metadata.fileSize)}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Uploaded:</span>
            <span className="font-medium">
              {document.metadata.uploadDate.toLocaleDateString()}
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Layers className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Chunks:</span>
            <span className="font-medium">{document.chunks.length} processed</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <h5 className="font-medium text-gray-900 mb-2">Content Preview</h5>
          <div className="bg-gray-50 rounded-lg p-3 max-h-32 overflow-y-auto">
            <p className="text-sm text-gray-700">
              {document.content.slice(0, 300)}
              {document.content.length > 300 && '...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentViewer;