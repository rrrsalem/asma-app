import { StrictMode } from 'react'

function helloWorld() {
  console.log('Hello, World!');
}

helloWorld();
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
