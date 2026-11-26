document.addEventListener("DOMContentLoaded", () => {
  // Hapus widget lama jika ada agar tidak ganda
  const oldWidget = document.getElementById("kliko-widget-root");
  if (oldWidget) oldWidget.remove();

  const style = document.createElement("style");
  style.textContent = `
    #kliko-widget-root {
      position: fixed;
      bottom: 78px;
      right: 22px;
      z-index: 9999;
      font-family: var(--font-body, 'Poppins', sans-serif);
    }

    /* Launcher: Satu kesatuan ikon Kliko besar yang menonjol + tag "Tanya Kliko" */
    #kliko-toggle-btn {
      position: relative;
      width: 82px;
      height: 82px;
      padding: 0;
      border: none;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    #kliko-toggle-btn:hover {
      transform: translateY(-4px) scale(1.05);
    }

    .kliko-launcher-base {
      position: absolute;
      inset: 4px;
      border-radius: 26px;
      background: linear-gradient(145deg, #FBBF24 0%, #F97316 100%);
      border: 3px solid #FFFFFF;
      box-shadow: 0 14px 30px rgba(249, 115, 22, 0.38), 0 4px 12px rgba(17, 24, 39, 0.16);
      transition: border-radius 0.25s ease, box-shadow 0.25s ease;
    }

    #kliko-toggle-btn:hover .kliko-launcher-base {
      box-shadow: 0 18px 36px rgba(249, 115, 22, 0.48), 0 6px 16px rgba(17, 24, 39, 0.2);
    }

    .kliko-toggle-avatar {
      position: relative;
      z-index: 2;
      width: 84px;
      height: 84px;
      margin-top: -12px;
      object-fit: contain;
      filter: drop-shadow(0 6px 10px rgba(17, 24, 39, 0.22));
      transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    #kliko-toggle-btn:hover .kliko-toggle-avatar {
      transform: rotate(-5deg) scale(1.07);
    }

    .kliko-toggle-tag {
      position: absolute;
      bottom: -6px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 3;
      padding: 3px 10px;
      border-radius: 999px;
      background: #111827;
      color: #FDE68A;
      border: 2px solid #FFFFFF;
      font-family: var(--font-heading, 'Fredoka', sans-serif);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.02em;
      white-space: nowrap;
      box-shadow: 0 4px 10px rgba(17, 24, 39, 0.25);
    }

    .kliko-toggle-dot {
      position: absolute;
      top: 4px;
      right: 4px;
      z-index: 4;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #22C55E;
      border: 2.5px solid #FFFFFF;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
    }

    /* Jendela Chat */
    #kliko-chat-box {
      display: none;
      width: 375px;
      max-width: calc(100vw - 28px);
      height: 500px;
      max-height: calc(100vh - 150px);
      background: #FFFDF7;
      border-radius: 24px;
      box-shadow: 0 24px 60px rgba(17, 24, 39, 0.22), 0 0 0 1px rgba(245, 158, 11, 0.25);
      flex-direction: column;
      overflow: hidden;
      margin-bottom: 16px;
      transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  height 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }

    #kliko-chat-box.open {
      display: flex;
      animation: kliko-pop 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    #kliko-chat-box.expanded {
      width: min(700px, calc(100vw - 32px));
      height: min(80vh, 680px);
      max-height: calc(100vh - 110px);
    }

    @keyframes kliko-pop {
      from { opacity: 0; transform: translateY(14px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Header Cerah & Dominan Maskot */
    #kliko-header {
      background: linear-gradient(135deg, #FBBF24 0%, #F97316 100%);
      color: #1F1209;
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }

    .kliko-header-left {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .kliko-header-avatar {
      width: 54px;
      height: 54px;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.92);
      border: 2px solid #FFFFFF;
      padding: 3px;
      object-fit: contain;
      flex-shrink: 0;
      box-shadow: 0 6px 14px rgba(124, 45, 18, 0.18);
    }

    #kliko-header-title {
      font-family: var(--font-heading, 'Fredoka', sans-serif);
      font-weight: 700;
      color: #1F1209;
      font-size: 16px;
      line-height: 1.2;
    }

    #kliko-header-sub {
      font-size: 11.5px;
      font-weight: 600;
      color: rgba(31, 18, 9, 0.78);
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 2px;
    }

    .kliko-online-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #16A34A;
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.85);
      display: inline-block;
    }

    .kliko-header-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .kliko-icon-btn {
      width: 34px;
      height: 34px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.55);
      color: #1F1209;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.2s ease;
    }

    .kliko-icon-btn:hover {
      background: rgba(255, 255, 255, 0.65);
      transform: scale(1.06);
    }

    /* Area Pesan */
    #kliko-messages {
      flex: 1;
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      font-size: 13.5px;
      background: #FFFDF7;
    }

    .kliko-msg {
      padding: 11px 15px;
      border-radius: 18px;
      max-width: 84%;
      line-height: 1.5;
      word-wrap: break-word;
    }

    .kliko-msg.bot {
      background: #FFFFFF;
      color: #1F2937;
      align-self: flex-start;
      border: 1px solid #F3E8D2;
      border-bottom-left-radius: 6px;
      box-shadow: 0 2px 8px rgba(31, 18, 9, 0.05);
    }

    .kliko-msg.user {
      background: #1F2937;
      color: #FFFFFF;
      align-self: flex-end;
      border-bottom-right-radius: 6px;
      box-shadow: 0 4px 12px rgba(31, 41, 55, 0.16);
    }

    .kliko-msg.loading {
      color: #6B7280;
      font-style: italic;
    }

    /* Quick Replies */
    #kliko-quick-wrap {
      padding: 9px 12px;
      background: #FFFFFF;
      border-top: 1px solid #F3E8D2;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .kliko-quick-btn {
      background: #FFF7ED;
      border: 1px solid #FDBA74;
      color: #9A3412;
      border-radius: 999px;
      padding: 5px 12px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.15s ease, border-color 0.2s ease;
    }

    .kliko-quick-btn:hover {
      background: #FDE68A;
      border-color: #F59E0B;
      color: #1F1209;
      transform: translateY(-1px);
    }

    /* Input Bar */
    #kliko-form {
      display: flex;
      align-items: center;
      padding: 10px 12px;
      background: #FFFFFF;
      border-top: 1px solid #F3E8D2;
      gap: 8px;
    }

    #kliko-input {
      flex: 1;
      border: 1.5px solid #E5E7EB;
      border-radius: 999px;
      padding: 9px 15px;
      font-family: inherit;
      font-size: 13.5px;
      color: #111827;
      background: #F9FAFB;
      outline: none;
      transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
    }

    #kliko-input:focus {
      border-color: #F97316;
      background: #FFFFFF;
      box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.14);
    }

    #kliko-send-btn {
      background: linear-gradient(135deg, #FBBF24 0%, #F97316 100%);
      color: #1F1209;
      border: none;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 15px;
      flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(249, 115, 22, 0.28);
      transition: transform 0.2s ease;
    }

    #kliko-send-btn:hover {
      transform: scale(1.07);
    }

    @media (max-width: 639px) {
      #kliko-widget-root {
        bottom: 72px;
        right: 14px;
      }
      #kliko-chat-box {
        width: calc(100vw - 28px);
        height: 68vh;
      }
      #kliko-chat-box.expanded {
        width: calc(100vw - 28px);
        height: 82vh;
        max-height: calc(100vh - 96px);
      }
    }
  `;
  document.head.appendChild(style);

  // Buat elemen HTML chatbot otomatis
  const root = document.createElement("div");
  root.id = "kliko-widget-root";
  root.innerHTML = `
    <div id="kliko-chat-box" role="dialog" aria-label="Kliko AI Assistant">
      <div id="kliko-header">
        <div class="kliko-header-left">
          <img src="assets/KlikoLambaiTangan.png" alt="Kliko" class="kliko-header-avatar" onerror="this.src='assets/kliko.png'" />
          <div>
            <div id="kliko-header-title">Kliko Assistant</div>
            <div id="kliko-header-sub"><span class="kliko-online-dot"></span> Online &bull; Pisang Klik</div>
          </div>
        </div>
        <div class="kliko-header-actions">
          <button id="kliko-expand-btn" class="kliko-icon-btn" type="button" title="Perbesar tampilan chat" aria-label="Perbesar tampilan chat">
            <i class="bi bi-arrows-angle-expand" aria-hidden="true"></i>
          </button>
          <button id="kliko-close-btn" class="kliko-icon-btn" type="button" title="Tutup chat" aria-label="Tutup chat">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div id="kliko-messages" data-lenis-prevent>
        <div class="kliko-msg bot">
          Halo! Saya <strong>Kliko</strong>. Ada yang mau ditanyakan soal menu, harga, pembayaran, atau pengantaran area Indralaya?
        </div>
      </div>

      <div id="kliko-quick-wrap">
        <button type="button" class="kliko-quick-btn" data-q="Apa saja menu dan varian rasa Pisang Klik?">Menu & Rasa</button>
        <button type="button" class="kliko-quick-btn" data-q="Bagaimana metode pembayarannya?">Pembayaran</button>
        <button type="button" class="kliko-quick-btn" data-q="Apakah melayani delivery area Indralaya?">Delivery Indralaya</button>
        <button type="button" class="kliko-quick-btn" data-q="Minta kontak admin WhatsApp">Kontak Admin</button>
      </div>

      <form id="kliko-form">
        <input id="kliko-input" type="text" placeholder="Ketik pertanyaanmu..." autocomplete="off" />
        <button id="kliko-send-btn" type="submit" aria-label="Kirim pesan">
          <i class="bi bi-send-fill" aria-hidden="true"></i>
        </button>
      </form>
    </div>

    <div style="display:flex;justify-content:flex-end;">
      <button id="kliko-toggle-btn" type="button" aria-label="Buka chat dengan Kliko">
        <span class="kliko-launcher-base" aria-hidden="true"></span>
        <img src="assets/KlikoLambaiTangan.png" alt="Kliko" class="kliko-toggle-avatar" onerror="this.src='assets/kliko.png'" />
        <span class="kliko-toggle-dot" aria-hidden="true"></span>
        <span class="kliko-toggle-tag">Tanya Kliko</span>
      </button>
    </div>
  `;
  document.body.appendChild(root);

  const chatBox = document.getElementById("kliko-chat-box");
  const toggleBtn = document.getElementById("kliko-toggle-btn");
  const expandBtn = document.getElementById("kliko-expand-btn");
  const closeBtn = document.getElementById("kliko-close-btn");
  const messagesEl = document.getElementById("kliko-messages");
  const form = document.getElementById("kliko-form");
  const input = document.getElementById("kliko-input");

  toggleBtn.addEventListener("click", () => {
    chatBox.classList.toggle("open");
    if (chatBox.classList.contains("open")) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
      input.focus();
    }
  });

  expandBtn.addEventListener("click", () => {
    const isExpanded = chatBox.classList.toggle("expanded");
    expandBtn.title = isExpanded ? "Perkecil tampilan chat" : "Perbesar tampilan chat";
    expandBtn.setAttribute("aria-label", expandBtn.title);
    expandBtn.innerHTML = isExpanded
      ? '<i class="bi bi-arrows-angle-contract" aria-hidden="true"></i>'
      : '<i class="bi bi-arrows-angle-expand" aria-hidden="true"></i>';
    messagesEl.scrollTop = messagesEl.scrollHeight;
  });

  closeBtn.addEventListener("click", () => {
    chatBox.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && chatBox.classList.contains("open")) {
      chatBox.classList.remove("open");
    }
  });

  root.querySelectorAll(".kliko-quick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleUserQuery(btn.getAttribute("data-q"));
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    handleUserQuery(text);
  });

  function formatText(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function addMessage(html, sender, extraClass = "") {
    const div = document.createElement("div");
    div.className = `kliko-msg ${sender}${extraClass ? " " + extraClass : ""}`;
    div.innerHTML = html;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  async function handleUserQuery(text) {
    addMessage(formatText(text), "user");
    const loading = addMessage("Kliko sedang mengetik...", "bot", "loading");

    try {
      const res = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });

      const data = await res.json();
      loading.remove();

      if (!res.ok || !data.reply) {
        addMessage(
          `Error server: ${data.error || "Gagal mendapat balasan"}`,
          "bot"
        );
        return;
      }

      addMessage(formatText(data.reply), "bot");
    } catch (err) {
      loading.remove();
      addMessage(
        `Error koneksi: ${err.message}`,
        "bot"
      );
    }
  }
});
