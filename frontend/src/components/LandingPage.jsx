import { useState } from 'react';
import logo from "../../public/GraphRAG_Logo.png";

export default function LandingPage({ isDarkMode, onToggleTheme, onStartChat }) {
  const features = [
    {
      image: 'https://cdn.pixabay.com/photo/2020/03/10/17/02/pdf-4919559_1280.png',
      title: 'PDF Upload',
      description: 'Upload one or more PDF files for processing. Extract text and content from your documents seamlessly.'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcLWeN-21Txu4tM6jsJPD4PkeGxLROTvjLpw&s',
      title: 'Knowledge Graph',
      description: 'Extract entities and relationships using LLM and store them as a knowledge graph in Neo4j database.'
    },
    {
      image: 'https://cdn-icons-png.flaticon.com/512/13331/13331037.png',
      title: 'AI Chatbot',
      description: 'Chat with an AI assistant that uses the knowledge graph for contextual and accurate answers.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Upload PDF',
      description: 'Drag and drop your PDF documents or click to browse files.'
    },
    {
      number: '02',
      title: 'Generate Graph',
      description: 'Extract entities and relationships to build a knowledge graph in Neo4j.'
    },
    {
      number: '03',
      title: 'Start Chatting',
      description: 'Ask questions about your documents and get AI-powered answers.'
    }
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Hero Section */}
      <div className={`relative overflow-hidden ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-600 to-indigo-700'}`}>
        {/* Graph Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="graphPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="3" fill="white"/>
                <circle cx="50" cy="30" r="2" fill="white"/>
                <circle cx="80" cy="20" r="3" fill="white"/>
                <circle cx="30" cy="60" r="2" fill="white"/>
                <circle cx="70" cy="70" r="3" fill="white"/>
                <circle cx="20" cy="90" r="2" fill="white"/>
                <circle cx="90" cy="90" r="2" fill="white"/>
                <circle cx="50" cy="50" r="3" fill="white"/>
                <line x1="10" y1="10" x2="50" y2="30" stroke="white" strokeWidth="1"/>
                <line x1="50" y1="30" x2="80" y2="20" stroke="white" strokeWidth="1"/>
                <line x1="10" y1="10" x2="30" y2="60" stroke="white" strokeWidth="1"/>
                <line x1="30" y1="60" x2="70" y2="70" stroke="white" strokeWidth="1"/>
                <line x1="70" y1="70" x2="90" y2="90" stroke="white" strokeWidth="1"/>
                <line x1="30" y1="60" x2="50" y2="50" stroke="white" strokeWidth="1"/>
                <line x1="50" y1="50" x2="70" y2="70" stroke="white" strokeWidth="1"/>
                <line x1="20" y1="90" x2="50" y2="50" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#graphPattern)"/>
          </svg>
        </div>

        {/* Navbar */}
        <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden">
              <img 
                src="https://graphrag.com/_astro/graphrag-logo.Cn2oxB6a.svg" 
                alt="GraphRAG Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-bold text-white">GraphRAG</span>
          </div>
          
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition-colors"
          >
            {isDarkMode ? (
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              PDF to GraphRAG
              <span className="block text-purple-200">Chatbot</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Transform your PDF documents into interactive knowledge graphs and chat with AI about your content using Retrieval Augmented Generation.
            </p>
            <button
              onClick={onStartChat}
              className="px-8 py-3 bg-white text-purple-600 font-medium rounded-md hover:bg-gray-100 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-16 md:h-24">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill={isDarkMode ? '#111827' : '#f9fafb'} />
          </svg>
        </div>
      </div>

      {/* Features Section */}
      <section className={`py-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
              How It Works
            </h2>
            <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
              Our GraphRAG chatbot combines the power of knowledge graphs with large language models to provide accurate, contextual answers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`p-8 rounded-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-md'}`}
              >
                <div className="w-14 h-14 rounded-lg overflow-hidden mb-6 mx-auto">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className={`text-xl font-semibold mb-3 text-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {feature.title}
                </h3>
                <p className={`text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className={`py-20 ${isDarkMode ? 'bg-gray-950' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
              Quick Start Guide
            </h2>
            <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Get started in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className={`text-6xl font-bold ${isDarkMode ? 'text-gray-800' : 'text-gray-200'} absolute -top-2 -left-2`}>
                  {step.number}
                </div>
                <div className={`relative pt-10 p-6 rounded-lg ${isDarkMode ? 'bg-gray-900 border border-gray-800' : 'bg-gray-50'}`}>
                  <h3 className={`text-xl font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {step.title}
                  </h3>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 ${isDarkMode ? 'bg-gray-900 border-t border-gray-800' : 'bg-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className={isDarkMode ? 'text-gray-500' : 'text-gray-500'}>
            Powered by Groq LLM • Neo4j Knowledge Graph • LangChain
          </p>
        </div>
      </footer>
    </div>
  );
}
