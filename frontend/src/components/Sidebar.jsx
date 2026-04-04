import { useState, useRef } from 'react';
import { Network } from "lucide-react";
import logo from "../../public/GraphRAG_Logo.png";

export default function Sidebar({
  uploadedDocs,
  onUpload,
  onGenerateGraph,
  isGeneratingGraph,
  graphGenerated,
  isDarkMode,
  onToggleTheme,
  onGoHome,
  selectedDocIndex,
  onSelectDoc
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [message, setMessage] = useState('');
  const fileInputRef = useRef(null);

  const pdfIconUrl = "https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg";

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFiles(files);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFiles(files);
    }
    e.target.value = '';
  };

  const handleFiles = async (files) => {
    const pdfFiles = Array.from(files).filter(file => file.type === 'application/pdf');

    if (pdfFiles.length === 0) {
      setMessage('Please select PDF files only.');
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    setMessage('');

    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 100);

    const formData = new FormData();
    pdfFiles.forEach(file => {
      formData.append('pdf_files', file);
    });

    try {
      const response = await fetch('/api/upload_pdf', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      const data = await response.json();

      if (data.success) {
        setMessage(data.message);
        onUpload({
          name: data.uploaded_doc_name,
          triplets: data.extracted_triplets,
          documentText: data.document_text
        });
      } else {
        setMessage(data.message || 'Error uploading file');
      }
    } catch (error) {
      setMessage('Error uploading file: ' + error.message);
    } finally {
      setTimeout(() => {
        setUploading(false);
        setUploadProgress(0);
      }, 500);
    }
  };

  const handleGenerateGraph = async () => {
    await onGenerateGraph();
  };

  const bgColor = isDarkMode ? 'bg-gray-900' : 'bg-white';
  const borderColor = isDarkMode ? 'border-gray-800' : 'border-gray-200';
  const textColor = isDarkMode ? 'text-white' : 'text-gray-900';
  const subTextColor = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const hoverBg = isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100';

  return (
    <aside className={`w-80 ${bgColor} border-r ${borderColor} flex flex-col h-full`}>
      {/* Header */}
      <div className={`p-4 border-b ${borderColor}`}>
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onGoHome}
            className={`px-4 py-2 rounded-md text-sm font-medium ${hoverBg} transition-colors ${textColor}`}
          >
            Home
          </button>

          <button
            onClick={onToggleTheme}
            className={`p-2 rounded-md ${hoverBg} transition-colors ${textColor}`}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden">
            <img
              src={logo}
              alt="Chatbot Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className={`text-lg font-semibold ${textColor}`}>GraphRAG</h2>
            <p className={`text-xs ${subTextColor}`}>
              PDF to Graph Chatbot
            </p>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <div className={`p-4 border-b ${borderColor}`}>
        <h2 className={`text-base font-medium ${textColor} mb-4`}>Upload Documents</h2>

        <div
          className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors ${isDragging
              ? 'border-purple-500 bg-purple-500/5'
              : isDarkMode
                ? 'border-gray-600 hover:border-gray-500'
                : 'border-gray-300 hover:border-gray-400'
            } ${uploading ? 'cursor-wait opacity-75' : 'cursor-pointer'}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !uploading && fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            multiple
            className="hidden"
            onChange={handleFileSelect}
            disabled={uploading}
          />

          {uploading ? (
            <div className="space-y-2">
              <div className="relative w-16 h-16 mx-auto">
                <svg className="w-16 h-16 animate-spin text-gray-400" viewBox="0 0 100 100">
                  <circle
                    className="text-gray-200"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    cx="50"
                    cy="50"
                    r="40"
                  />
                  <circle
                    className="text-purple-500"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    cx="50"
                    cy="50"
                    r="40"
                    strokeLinecap="round"
                    strokeDasharray={`${uploadProgress * 2.51} 251`}
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <span className={`absolute inset-0 flex items-center justify-center text-sm font-medium ${subTextColor}`}>
                  {uploadProgress}%
                </span>
              </div>
              <p className={`text-sm ${subTextColor}`}>Uploading...</p>
            </div>
          ) : (
            <div className={subTextColor}>
              <p className="text-sm">
                Drop PDFs here or click to upload
              </p>
            </div>
          )}
        </div>

        {message && (
          <div className={`mt-3 p-2 rounded text-sm ${message.includes('Error')
              ? 'bg-red-50 text-red-600'
              : 'bg-green-50 text-green-600'
            }`}>
            {message}
          </div>
        )}
      </div>

      {/* Generate Graph Button */}
      {uploadedDocs.length > 0 && (
        <div className="p-4">
          <button
            onClick={handleGenerateGraph}
            disabled={isGeneratingGraph}
            className={`flex items-center justify-center gap-2 
                        w-full py-3 px-6 
                        rounded-full 
                        font-semibold text-white 
                        shadow-lg 
                        border-4 border-white 
                        transition-all duration-300 
                        hover:scale-105 
                        disabled:opacity-50 disabled:cursor-not-allowed 
                        ${graphGenerated
                ? "bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300"
                : "bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400"
              }`}
          >
            <Network size={20} />

            {isGeneratingGraph
              ? "Generating..."
              : graphGenerated
                ? "Regenerate Graph"
                : "Generate Graph"}
          </button>

          {graphGenerated && (
            <div className="mt-3 text-sm text-green-600 font-medium">
              Graph Active in Neo4j
            </div>
          )}
        </div>
      )}

      {/* Uploaded Documents List */}
      <div className="flex-1 overflow-auto p-4">
        <h3 className={`text-sm font-medium ${subTextColor} mb-3`}>
          Uploaded Documents ({uploadedDocs.length})
        </h3>
        <ul className="space-y-2">
          {uploadedDocs.map((doc, index) => (
            <li
              key={index}
              onClick={() => onSelectDoc(index)}
              className={`rounded-lg p-2 flex items-center gap-3 cursor-pointer transition-colors ${selectedDocIndex === index
                  ? isDarkMode
                    ? 'bg-purple-500/20 border border-purple-500/50'
                    : 'bg-purple-100 border border-purple-300'
                  : isDarkMode
                    ? 'bg-gray-800/50 hover:bg-gray-800'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
            >
              <div className="w-8 h-8 rounded flex-shrink-0 overflow-hidden">
                <img
                  src={pdfIconUrl}
                  alt="PDF"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className={`text-sm truncate block ${selectedDocIndex === index ? (isDarkMode ? 'text-white' : 'text-gray-900') : (isDarkMode ? 'text-gray-300' : 'text-gray-700')}`} title={doc.name}>
                  {doc.name}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {uploadedDocs.length === 0 && (
          <p className={`text-sm ${subTextColor} text-center py-4`}>
            No documents uploaded yet
          </p>
        )}
      </div>
    </aside>
  );
}
