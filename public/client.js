const chatEl = document.getElementById('chat');
const form = document.getElementById('form');
const msgInput = document.getElementById('msg');
const charSelect = document.getElementById('char');

function append(role, text) {
  const d = document.createElement('div');
  d.className = 'msg ' + (role === 'user' ? 'user' : 'char');
  d.textContent = text;
  chatEl.appendChild(d);
  const clear = document.createElement('div'); clear.className = 'clear';
  chatEl.appendChild(clear);
  chatEl.scrollTop = chatEl.scrollHeight;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = msgInput.value.trim();
  if (!text) return;
  append('user', `You: ${text}`);
  msgInput.value = '';
  try {
    const res = await fetch('/api/message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ characterId: charSelect.value, message: text })
    });
    const data = await res.json();
    append('char', `${data.character.name}: ${data.reply}`);
  } catch (err) {
    append('char', 'Character: Network error — could not reach server.');
  }
});
