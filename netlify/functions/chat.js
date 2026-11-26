exports.handler = async (event) => {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: "Method Not Allowed" })
        };
    }

    // Kumpulkan semua variabel yang berawalan GEMINI_API_KEY (GEMINI_API_KEY, GEMINI_API_KEY2, dst.)
    const apiKeys = Object.keys(process.env)
        .filter((key) => key.startsWith("GEMINI_API_KEY"))
        .map((key) => (process.env[key] || "").trim())
        .filter(Boolean);

    if (apiKeys.length === 0) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "GEMINI_API_KEY belum terbaca di Netlify" })
        };
    }

    try {
        const { message } = JSON.parse(event.body || "{}");
        const systemPrompt = `Kamu adalah Kliko, asisten AI resmi dari brand camilan "Pisang Klik" (Snack & Tech 2026).
Jawab pertanyaan pelanggan dengan ramah, singkat, santai, dan membantu dalam bahasa Indonesia.
Informasi Pisang Klik:
- Produk: Pisang goreng crispy renyah di luar, lumer di dalam dengan pilihan topping Chocolate, Strawberry, dan Matcha.
- Pemesanan & Pembayaran: Bisa dipesan langsung lewat website (Studio Racik / Menu) lalu diteruskan ke WhatsApp Admin (+62 857-0947-9848). Pembayaran mendukung QRIS dan transfer.
- Pengantaran: Melayani area Indralaya (sekitar kampus UNSRI) dan sekitarnya.
- Kontak Admin WhatsApp: +62 857-0947-9848.`;

        // Acak urutan key supaya pemakaian tersebar merata ke semua key
        const shuffledKeys = [...apiKeys].sort(() => Math.random() - 0.5);
        const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash-lite"];

        let lastError = "Semua server AI sedang sibuk, coba lagi sebentar ya.";

        for (const apiKey of shuffledKeys) {
            for (const model of models) {
                const response = await fetch(
                    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            contents: [
                                {
                                    role: "user",
                                    parts: [{ text: `${systemPrompt}\n\nPertanyaan pelanggan: ${message}` }]
                                }
                            ]
                        })
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    const reply =
                        data.candidates?.[0]?.content?.parts?.[0]?.text ||
                        "Maaf, Kliko belum bisa menjawab itu.";
                    return {
                        statusCode: 200,
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ reply })
                    };
                }

                lastError = data.error?.message || lastError;
            }
        }

        return {
            statusCode: 503,
            body: JSON.stringify({ error: lastError })
        };
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: err.message })
        };
    }
};