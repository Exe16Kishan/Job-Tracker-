import Logo from '@/assets/crx.svg'
import { useState } from 'react'
import './App.css'
import { scrapeJob } from '../scrapeJob'

function App() {
  const [show, setShow] = useState(false)
  const [status, setStatus] = useState<'idle' | 'tracked' | 'error'>('idle')

  const handleTrack = () => {
    const jobData = scrapeJob()
    console.log('[JobTracker] Scraped data:', jobData)
    if (!jobData) {
      setStatus('error')
      return
    }

    // background script ko bhejo, jo API call karega
    chrome.runtime.sendMessage(
      { type: 'TRACK_JOB', data: { ...jobData, url: window.location.href } },
      (response) => {
        setStatus(response?.success ? 'tracked' : 'error')
      }
    )
  }

  const toggle = () => setShow(!show)

  return (
    <div className="popup-container">
      {show && (
        <div className={`popup-content ${show ? 'opacity-100' : 'opacity-0'}`}>
          {status === 'idle' && <button onClick={handleTrack}>+ Track this job</button>}
          {status === 'tracked' && <h1>✓ Tracked!</h1>}
          {status === 'error' && <p>Couldn't detect a job posting here</p>}
        </div>
      )}
      <button className="toggle-button" onClick={toggle}>
        <img src={Logo} alt="CRXJS logo" className="button-icon" />
      </button>
    </div>
  )
}

export default App