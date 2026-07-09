import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>🌳 Face Rootz Matters</h1>
      <p>Your Family. Your Story. One Place.</p>
      <button onClick={() => setCount(count + 1)}>
        Click me: {count}
      </button>
    </div>
  );
}

export default App;
