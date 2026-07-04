console.log('[Background] Service worker started')

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('[Background] Received message:', message)
  
  if (message.type === 'TRACK_JOB') {
    // abhi ke liye fake success bhejo, test karne ke liye
    sendResponse({ success: true, data: message.data })
  }
  return true // async response allow karta hai
})