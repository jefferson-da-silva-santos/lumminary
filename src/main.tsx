import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MyCustomComponent from './MyCustomComponent.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MyCustomComponent />
  </StrictMode>,
)
