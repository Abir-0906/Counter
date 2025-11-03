import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Welcome to My React App!</h1>
      <p>This is a simple React project without any external libraries.</p>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count - 1)} style={{ margin: '5px' }}>-</button>
      <button onClick={() => setCount(count + 1)} style={{ margin: '5px' }}>+</button>
      <button onClick={() => setCount(count + 2)} style={{ margin: '5px' }}>+</button>
      <button onClick={() => setCount(count - 2)} style={{ margin: '5px' }}>+</button>
    </div>
  );
}
