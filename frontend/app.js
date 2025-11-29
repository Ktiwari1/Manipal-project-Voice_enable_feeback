// Voice Feedback JS
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusDiv = document.getElementById('status');
const transcriptEl = document.getElementById('transcript');
const saveBtn = document.getElementById('saveBtn');
const feedbackList = document.getElementById('feedbackList');
const usernameEl = document.getElementById('username');   // 👈 new line


let recognition;
let recognizing = false;
let startTime;

// Initialize Speech Recognition
function initRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    statusDiv.textContent = '❌ Web Speech API not supported in this browser.';
    startBtn.disabled = true;
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = () => {
    recognizing = true;
    statusDiv.textContent = '🎙️ Listening...';
    startBtn.classList.add('recording-glow');
    startBtn.disabled = true;
    stopBtn.disabled = false;
    startTime = Date.now();
  };

  recognition.onresult = (event) => {
    let final = '', interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) final += res[0].transcript;
      else interim += res[0].transcript;
    }
    transcriptEl.value = (final + ' ' + interim).trim();
  };

  recognition.onend = () => {
    recognizing = false;
    statusDiv.textContent = 'Status: Idle';
    startBtn.classList.remove('recording-glow');
    startBtn.disabled = false;
    stopBtn.disabled = true;
  };
}

startBtn.addEventListener('click', () => {
  if (!recognition) initRecognition();
  recognition.start();
});

stopBtn.addEventListener('click', () => {
  if (recognition && recognizing) recognition.stop();
});


saveBtn.addEventListener('click', async () => {
  const text = transcriptEl.value.trim();


  if (!text) return alert('Please record or type your feedback.');

  const username = usernameEl.value; // 👈 get selected user

  const payload = {
    username,  // 👈 include username here
    productName: 'GTA V Premium Edition',
    feedback: text,
    metadata: {
      language: recognition ? recognition.lang : navigator.language,
      duration: startTime ? Math.round((Date.now() - startTime)/1000) : undefined,
      userAgent: navigator.userAgent
    }
  };
  console.log("Payload being sent:", payload);

  try {
    
    const res = await fetch('http://localhost:5000/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Backend not reachable');
    alert('✅ Feedback saved!');
    transcriptEl.value = '';
    loadFeedback();
  } catch (err) {
    console.warn('⚠️ Backend not running.');
    addLocalFeedback(`${username}: ${payload.feedback}`);
  }
});


// Display feedback list (demo mode)
function addLocalFeedback(text) {
  const div = document.createElement('div');
  div.className = 'p-2 rounded-lg bg-gray-700';
  div.innerHTML = `<strong>${new Date().toLocaleString()}:</strong> ${text}`;
  feedbackList.prepend(div);
}

async function loadFeedback() {
  try {
    const res = await fetch('http://localhost:5000/api/feedback');
    if (!res.ok) throw new Error();
    const list = await res.json();
    feedbackList.innerHTML = list.map(
  f => `
  <div class="p-2 rounded-lg bg-gray-700">
    <strong>${f.username}</strong> 
    <span class="text-gray-400 text-xs">(${new Date(f.createdAt).toLocaleString()})</span><br>
    ${f.feedback}
  </div>`
).join('');

  } catch {
    feedbackList.innerHTML = '<p class="text-gray-400">⚠️ Backend not connected.</p>';
  }
}

window.addEventListener('load', loadFeedback);
