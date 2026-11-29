import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/antonio'
import '@fontsource-variable/manrope'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/mrs-saint-delafield/400.css'
import './index.css'
import './App.css'

export function mount(page) {
  createRoot(document.getElementById('root')).render(<StrictMode>{page}</StrictMode>)
}
