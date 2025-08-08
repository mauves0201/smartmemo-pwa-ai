
import { useState } from 'react';

export default function Home() {
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");

  const handleRecord = () => {
    alert("録音機能は後で追加予定です");
  };

  const handleSummarize = async () => {
    // AI要約はOpenAI APIと連携予定
    setSummary("これはサンプルの要約です");
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>SmartMemo PWA AI</h1>
      <textarea
        style={{ width: '100%', height: 200 }}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="ここにメモを書いてください"
      />
      <div style={{ marginTop: 10 }}>
        <button onClick={handleRecord}>🎤 録音</button>
        <button onClick={handleSummarize} style={{ marginLeft: 10 }}>🤖 要約</button>
      </div>
      {summary && (
        <div style={{ marginTop: 20 }}>
          <h2>要約</h2>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}
