import { orderPost } from './script'
console.log(orderPost)
function copyTrackingNumber() {
  const trackingNumElement = document.getElementById('tracking-number');
  const copyBtn = document.getElementById('copy-btn');
  
  if (!trackingNumElement || !copyBtn) return;

  const trackingText = trackingNumElement.innerText;

  navigator.clipboard.writeText(trackingText).then(() => {
    // UI Feedback Swap
    copyBtn.innerText = 'Copied!';
    copyBtn.style.color = '#10b981'; // Green
    
    // Revert state back after 2.5 seconds
    setTimeout(() => {
      copyBtn.innerText = 'Copy';
      copyBtn.style.color = '#4f46e5'; // Original Indigo
    }, 2500);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
}
