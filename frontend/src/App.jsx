import { useState, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [uploadedDocs, setUploadedDocs] = useState([]);
  const [selectedDocIndex, setSelectedDocIndex] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingGraph, setIsGeneratingGraph] = useState(false);
  const [graphGenerated, setGraphGenerated] = useState(false);

  const toggleTheme = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  const handleStartChat = useCallback(() => {
    setCurrentPage('chat');
  }, []);

  const handleGoHome = useCallback(() => {
    setCurrentPage('landing');
  }, []);

  const handleUpload = useCallback((doc) => {
    const newIndex = uploadedDocs.length;
    setUploadedDocs(prev => [...prev, doc]);
    setSelectedDocIndex(newIndex);
    setGraphGenerated(false);
  }, [uploadedDocs.length]);

  const handleSelectDoc = useCallback((index) => {
    setSelectedDocIndex(index);
    // Clear chat when switching documents
    setMessages([]);
  }, []);

  const handleGenerateGraph = useCallback(async () => {
    if (uploadedDocs.length === 0) return;

    setIsGeneratingGraph(true);

    try {
      // Get triplets from all uploaded documents
      const allTriplets = uploadedDocs.flatMap(doc => doc.triplets || []);

      const response = await fetch('/api/generate_graph', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ triplets: allTriplets }),
      });

      const data = await response.json();

      if (data.success) {
        setGraphGenerated(true);
      } else {
        alert(data.message || 'Error generating graph');
      }
    } catch (error) {
      alert('Error generating graph: ' + error.message);
    } finally {
      setIsGeneratingGraph(false);
    }
  }, [uploadedDocs]);

  const handleSendMessage = useCallback(async (question) => {
    setMessages(prev => [...prev, { role: 'user', content: question }]);
    setIsLoading(true);

    try {
      // Get the document text from the selected document
      const selectedDoc = uploadedDocs[selectedDocIndex];
      const documentText = selectedDoc?.documentText || '';

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          question,
          document_text: documentText
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Error: ' + data.message }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error: ' + error.message }]);
    } finally {
      setIsLoading(false);
    }
  }, [uploadedDocs, selectedDocIndex]);

  const handleClearChat = useCallback(() => {
    setMessages([]);
  }, []);

  // Show landing page
  if (currentPage === 'landing') {
    return (
      <LandingPage 
        isDarkMode={isDarkMode} 
        onToggleTheme={toggleTheme} 
        onStartChat={handleStartChat} 
      />
    );
  }

  // Show chat page
  return (
    <div className="h-screen flex bg-gray-950 overflow-hidden">
      <Sidebar
        uploadedDocs={uploadedDocs}
        onUpload={handleUpload}
        onGenerateGraph={handleGenerateGraph}
        isGeneratingGraph={isGeneratingGraph}
        graphGenerated={graphGenerated}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        onGoHome={handleGoHome}
        selectedDocIndex={selectedDocIndex}
        onSelectDoc={handleSelectDoc}
      />
      <ChatArea
        messages={messages}
        onSendMessage={handleSendMessage}
        onClearChat={handleClearChat}
        isLoading={isLoading}
        hasDocument={selectedDocIndex !== null}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}

export default App;
