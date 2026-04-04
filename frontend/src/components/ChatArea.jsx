import { useState, useRef, useEffect } from 'react';

export default function ChatArea({ 
  messages, 
  onSendMessage, 
  onClearChat,
  isLoading,
  hasDocument,
  isDarkMode 
}) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const bgColor = isDarkMode ? 'bg-gray-950' : 'bg-gray-50';
  const headerBg = isDarkMode ? 'bg-gray-900/80' : 'bg-white';
  const borderColor = isDarkMode ? 'border-gray-800' : 'border-gray-200';
  const textColor = isDarkMode ? 'text-white' : 'text-gray-900';
  const subTextColor = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const inputBg = isDarkMode ? 'bg-gray-800' : 'bg-white';
  const inputBorder = isDarkMode ? 'border-gray-700' : 'border-gray-300';

  return (
    <main className={`flex-1 flex flex-col ${bgColor}`}>
      {/* Header */}
      <header className={`h-16 ${headerBg} border-b ${borderColor} flex items-center justify-between px-6 flex-shrink-0`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/13331/13331037.png"
              alt="Chatbot Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className={`text-lg font-semibold ${textColor}`}>GraphChat Assistant</h2>
            <p className={`text-xs ${subTextColor}`}>
              {hasDocument ? 'Ready to answer questions' : 'Upload a document to start'}
            </p>
          </div>
        </div>
        <button
          onClick={onClearChat}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            isDarkMode 
              ? 'text-gray-400 hover:text-white hover:bg-gray-800' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          }`}
        >
          Clear
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-auto p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="w-24 h-24 rounded-xl overflow-hidden mx-auto mb-4">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/13331/13331037.png"
                  alt="Chatbot Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className={`text-xl font-semibold ${textColor} mb-2`}>Welcome to GraphChat</h3>
              <p className={subTextColor}>
                Upload a PDF document and generate a knowledge graph to start asking questions about your documents.
              </p>
            </div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-lg px-4 py-3 ${
                  msg.role === 'user'
                    ? 'bg-purple-600 text-white'
                    : isDarkMode
                      ? 'bg-gray-800 text-gray-100'
                      : 'bg-white text-gray-900 border border-gray-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded flex-shrink-0 mt-0.5 overflow-hidden">
                      <img 
                        src="https://cdn-icons-png.flaticon.com/512/13331/13331037.png"
                        alt="Chatbot Logo"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 whitespace-pre-wrap">{msg.content}</div>
                </div>
              </div>
            </div>
          ))
        )}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className={`rounded-lg px-4 py-3 ${isDarkMode ? 'bg-gray-800' : 'bg-white border border-gray-200'}`}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded flex-shrink-0 overflow-hidden">
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/13331/13331037.png"
                    alt="Chatbot Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex gap-1">
                  <span className={`w-2 h-2 rounded-full animate-bounce ${isDarkMode ? 'bg-gray-400' : 'bg-gray-500'}`} style={{ animationDelay: '0ms' }} />
                  <span className={`w-2 h-2 rounded-full animate-bounce ${isDarkMode ? 'bg-gray-400' : 'bg-gray-500'}`} style={{ animationDelay: '150ms' }} />
                  <span className={`w-2 h-2 rounded-full animate-bounce ${isDarkMode ? 'bg-gray-400' : 'bg-gray-500'}`} style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className={`p-4 border-t ${borderColor}`}>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={hasDocument ? "Ask a question..." : "Upload a document first..."}
              disabled={!hasDocument || isLoading}
              className={`w-full ${inputBg} border ${inputBorder} rounded-xl px-4 py-2.5 ${textColor} placeholder-gray-500 focus:outline-none focus:border-purple-500 disabled:opacity-50 disabled:cursor-not-allowed`}
            />
          </div>
          <button
            type="submit"
            disabled={!input.trim() || !hasDocument || isLoading}
            className={`p-2.5 rounded-xl transition-colors ${
              input.trim() && hasDocument && !isLoading
                ? 'bg-purple-600 hover:bg-purple-500'
                : 'bg-gray-400 cursor-not-allowed'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <svg 
              className="w-5 h-5 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </button>
        </form>
      </div>
    </main>
  );
}
