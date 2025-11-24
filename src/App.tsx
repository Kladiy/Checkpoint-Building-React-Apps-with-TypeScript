// ============================================
// MAIN APP COMPONENT - DEMONSTRATING TYPESCRIPT COMPONENTS
// ============================================

import React from 'react';
import './App.css';
// Import our converted TypeScript components
import Greeting from './components/Greeting';
import Counter from './components/Counter';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1 style={{ color: '#61dafb', marginBottom: '30px' }}>
          TypeScript Checkpoint - React Components
        </h1>

        <div style={{
          backgroundColor: 'white',
          color: '#282c34',
          padding: '30px',
          borderRadius: '10px',
          maxWidth: '800px',
          margin: '20px'
        }}>
          <div style={{ marginBottom: '30px', borderBottom: '2px solid #61dafb', paddingBottom: '20px' }}>
            <h2 style={{ color: '#61dafb' }}>Component 1: Functional Component (Greeting)</h2>
            <p style={{ fontSize: '14px', color: '#666' }}>
              This is a functional component with typed props
            </p>
            {/* Using the Greeting component with a string prop */}
            <Greeting name="TypeScript Developer" />
            <Greeting name="GOMYCODE Student" />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ color: '#61dafb' }}>Component 2: Class Component (Counter)</h2>
            <p style={{ fontSize: '14px', color: '#666' }}>
              This is a class component with typed state
            </p>
            {/* Using the Counter component */}
            <Counter />
          </div>

          <div style={{
            backgroundColor: '#f0f0f0',
            padding: '20px',
            borderRadius: '8px',
            marginTop: '30px'
          }}>
            <h3 style={{ color: '#282c34' }}>✅ Both components successfully converted to TypeScript!</h3>
            <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0 }}>
              <li>✓ Greeting: Functional component with typed props</li>
              <li>✓ Counter: Class component with typed state</li>
              <li>✓ Full type safety and IntelliSense support</li>
              <li>✓ Compile-time error checking enabled</li>
            </ul>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
