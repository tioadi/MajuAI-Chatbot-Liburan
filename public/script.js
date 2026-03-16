document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = userInput.value.trim();
        if (!text) return;

        appendMessage('user', text);
        userInput.value = '';

        const loadingId = 'loading-' + Date.now();
        appendLoading(loadingId);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ conversation: [{ role: 'user', text }] }),
            });

            document.getElementById(loadingId).remove();

            const data = await response.json();
            if (data && data.result) {
                appendMessage('bot', data.result);
            }
        } catch (error) {
            if(document.getElementById(loadingId)) document.getElementById(loadingId).remove();
            appendMessage('bot', 'Error: Gagal memproses permintaan liburan Anda.');
        }
    });

    // Fungsi untuk menambahkan pesan dengan avatar gambar
    function appendMessage(sender, text) {
        const wrapper = document.createElement('div');
        wrapper.classList.add('message-wrapper', `${sender}-wrapper`);

        // Avatar Gambar
        const avatar = document.createElement('img');
        avatar.classList.add('avatar-image', `${sender}-avatar-img`);
        avatar.src = sender === 'bot' ? 'bot-avatar.png' : 'user-avatar.png'; // Path gambar
        avatar.alt = sender === 'bot' ? 'Bot Avatar' : 'User Avatar';

        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', `${sender}-message`);
        msgDiv.textContent = text;

        wrapper.appendChild(avatar);
        wrapper.appendChild(msgDiv);
        chatBox.appendChild(wrapper);
        
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Fungsi untuk loading dengan avatar gambar dan animasi titik bergerak
    function appendLoading(id) {
        const loader = document.createElement('div');
        loader.id = id;
        loader.classList.add('message-wrapper', 'bot-wrapper');
        
        // Avatar Bot untuk loading
        const avatar = document.createElement('img');
        avatar.classList.add('avatar-image', 'bot-avatar-img');
        avatar.src = 'bot-avatar.png';
        avatar.alt = 'Bot Avatar';

        const loadingMsgDiv = document.createElement('div');
        loadingMsgDiv.classList.add('message', 'bot-message', 'typing-indicator');
        loadingMsgDiv.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';

        loader.appendChild(avatar);
        loader.appendChild(loadingMsgDiv);
        chatBox.appendChild(loader);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
});