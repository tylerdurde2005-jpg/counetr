import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [showText, setShowText] = useState(false)
  const [inputText, setInputText] = useState('')
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const bgColor = theme === 'light' ? '#ffffff' : '#1a1a1a'
  const textColor = theme === 'light' ? '#000000' : '#ffffff'
  const containerBg = theme === 'light' ? '#f5f5f5' : '#2a2a2a'

  return (
    <div style={{ backgroundColor: bgColor, color: textColor, minHeight: '100vh', padding: '20px', transition: 'all 0.3s' }}>
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1>Theme Toggle</h1>
        <button onClick={toggleTheme} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>

      <div style={{ backgroundColor: containerBg, padding: '20px', marginTop: '20px', textAlign: 'center', borderRadius: '5px' }}>
        <h1>Counter</h1>
        <h2>{count}</h2>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <div style={{ backgroundColor: containerBg, padding: '20px', marginTop: '20px', textAlign: 'center', borderRadius: '5px' }}>
        <h1>Show/Hide Text</h1>
        <button onClick={() => setShowText(!showText)}>
          {showText ? 'Hide' : 'Show'}
        </button>
        {showText && <p>Hello! This is hidden text!</p>}
      </div>

      <div style={{ backgroundColor: containerBg, padding: '20px', marginTop: '20px', textAlign: 'center', borderRadius: '5px' }}>
        <h1>Input Field</h1>
        <input 
          type="text" 
          placeholder="Type something..." 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', width: '250px', backgroundColor: theme === 'light' ? '#ffffff' : '#333333', color: textColor, border: '1px solid #ccc' }}
        />
        <h3>You typed: {inputText}</h3>
      </div>
    </div>
  )
}

export default App
