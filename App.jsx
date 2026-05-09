import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Orbitron:wght@400;700;900&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .app {
    background: #050b14;
    min-height: 100vh;
    color: #c9f0ff;
    font-family: 'Rajdhani', sans-serif;
    font-size: 15px;
    position: relative;
    overflow-x: hidden;
  }

  .grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,200,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,200,255,0.04) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
    z-index: 0;
  }

  .scanline {
    position: fixed;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 3px,
      rgba(0,0,0,0.08) 3px,
      rgba(0,0,0,0.08) 4px
    );
    pointer-events: none;
    z-index: 0;
  }

  .container {
    max-width: 960px;
    margin: 0 auto;
    padding: 24px 16px 48px;
    position: relative;
    z-index: 1;
  }

  .header {
    text-align: center;
    margin-bottom: 32px;
    padding: 28px 20px;
    border: 1px solid rgba(0,220,255,0.2);
    background: rgba(0,30,50,0.6);
    position: relative;
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
  }

  .header::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(0,200,255,0.08) 0%, transparent 60%);
  }

  .badge {
    display: inline-block;
    font-family: 'Share Tech Mono', monospace;
    font-size: 10px;
    letter-spacing: 3px;
    color: #00dcff;
    border: 1px solid #00dcff;
    padding: 2px 10px;
    margin-bottom: 12px;
    text-transform: uppercase;
  }

  h1 {
    font-family: 'Orbitron', sans-serif;
    font-size: 22px;
    font-weight: 900;
    color: #fff;
    letter-spacing: 2px;
    line-height: 1.3;
    text-shadow: 0 0 20px rgba(0,200,255,0.5);
  }

  .subtitle {
    font-family: 'Share Tech Mono', monospace;
    font-size: 11px;
    color: rgba(200,240,255,0.5);
    letter-spacing: 2px;
    margin-top: 8px;
  }

  .tabs {
    display: flex;
    gap: 2px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .tab {
    flex: 1;
    min-width: 100px;
    padding: 10px 8px;
    background: rgba(0,20,35,0.8);
    border: 1px solid rgba(0,180,220,0.15);
    color: rgba(150,220,255,0.5);
    font-family: 'Rajdhani', sans-serif;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    cursor: pointer;
    text-transform: uppercase;
    transition: all 0.2s;
    text-align: center;
  }

  .tab:hover {
    background: rgba(0,180,220,0.1);
    color: #00dcff;
    border-color: rgba(0,200,255,0.3);
  }

  .tab.active {
    background: rgba(0,180,220,0.15);
    border-color: #00dcff;
    color: #00dcff;
    box-shadow: 0 0 12px rgba(0,200,255,0.2), inset 0 0 20px rgba(0,200,255,0.05);
  }

  .panel {
    display: none;
  }
  .panel.active {
    display: block;
  }

  .card {
    background: rgba(0,20,35,0.85);
    border: 1px solid rgba(0,180,220,0.2);
    padding: 20px;
    margin-bottom: 16px;
    position: relative;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
  }

  .card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, #00dcff, transparent);
  }

  .card-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 13px;
    font-weight: 700;
    color: #00dcff;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .card-title .icon { font-size: 16px; }

  .metric-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 12px;
    margin-bottom: 16px;
  }

  .metric {
    background: rgba(0,150,200,0.08);
    border: 1px solid rgba(0,200,255,0.15);
    padding: 12px;
    text-align: center;
  }

  .metric-value {
    font-family: 'Share Tech Mono', monospace;
    font-size: 22px;
    font-weight: 700;
    color: #00ff88;
    line-height: 1;
    margin-bottom: 4px;
  }

  .metric-value.warn { color: #ffcc00; }
  .metric-value.danger { color: #ff4455; }
  .metric-value.primary { color: #00dcff; }

  .metric-label {
    font-size: 10px;
    color: rgba(150,220,255,0.5);
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-family: 'Share Tech Mono', monospace;
    font-size: 12px;
  }

  th {
    text-align: left;
    padding: 8px 10px;
    background: rgba(0,150,200,0.12);
    color: #00dcff;
    font-family: 'Rajdhani', sans-serif;
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
    border-bottom: 1px solid rgba(0,200,255,0.2);
  }

  td {
    padding: 8px 10px;
    border-bottom: 1px solid rgba(0,100,150,0.1);
    color: #b0d8f0;
  }

  tr:hover td { background: rgba(0,150,200,0.05); }

  .highlight { color: #00ff88; font-weight: 700; }
  .warn-text { color: #ffcc00; }
  .danger-text { color: #ff4455; }

  .formula-box {
    background: rgba(0,0,0,0.4);
    border-left: 3px solid #00dcff;
    padding: 12px 16px;
    margin: 12px 0;
    font-family: 'Share Tech Mono', monospace;
    font-size: 12px;
    color: #7de8ff;
    line-height: 1.8;
  }

  .alert {
    padding: 12px 16px;
    margin: 12px 0;
    font-size: 13px;
    font-weight: 600;
    display: flex;
    gap: 10px;
    align-items: flex-start;
  }

  .alert-green {
    background: rgba(0,255,100,0.08);
    border-left: 3px solid #00ff88;
    color: #80ffbb;
  }

  .alert-yellow {
    background: rgba(255,200,0,0.08);
    border-left: 3px solid #ffcc00;
    color: #ffe080;
  }

  .alert-red {
    background: rgba(255,50,70,0.08);
    border-left: 3px solid #ff4455;
    color: #ff8090;
  }

  .progress-bar {
    height: 6px;
    background: rgba(0,100,150,0.2);
    margin: 6px 0;
    position: relative;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #00dcff, #00ff88);
    box-shadow: 0 0 8px rgba(0,200,255,0.5);
    transition: width 0.3s;
  }

  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  @media(max-width: 580px) {
    .two-col { grid-template-columns: 1fr; }
    .tab { font-size: 10px; padding: 8px 4px; }
    h1 { font-size: 17px; }
    .metric-value { font-size: 18px; }
  }

  p { line-height: 1.7; color: #9ecfe8; margin-bottom: 8px; }

  ul { padding-left: 16px; }
  ul li { margin-bottom: 6px; color: #9ecfe8; line-height: 1.6; }

  .section-note {
    font-family: 'Share Tech Mono', monospace;
    font-size: 10px;
    color: rgba(150,200,255,0.4);
    letter-spacing: 1px;
    border-top: 1px solid rgba(0,150,200,0.15);
    padding-top: 10px;
    margin-top: 10px;
  }

  .tag {
    display: inline-block;
    padding: 1px 8px;
    font-size: 10px;
    font-family: 'Share Tech Mono', monospace;
    letter-spacing: 1px;
    border: 1px solid currentColor;
    margin: 2px;
  }

  .tag-green { color: #00ff88; }
  .tag-yellow { color: #ffcc00; }
  .tag-red { color: #ff4455; }
  .tag-blue { color: #00dcff; }

  .dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
    animation: blink 1.5s infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }

  .slider-container {
    margin: 12px 0;
  }

  .slider-label {
    display: flex;
    justify-content: space-between;
    font-family: 'Share Tech Mono', monospace;
    font-size: 11px;
    color: #00dcff;
    margin-bottom: 4px;
  }

  input[type=range] {
    width: 100%;
    accent-color: #00dcff;
  }

  .calc-result {
    background: rgba(0,255,100,0.06);
    border: 1px solid rgba(0,255,100,0.2);
    padding: 14px;
    margin-top: 12px;
    font-family: 'Share Tech Mono', monospace;
    font-size: 12px;
    color: #80ffbb;
    line-height: 2;
  }

  strong { color: #fff; }
`;

const TABS = [
  { id: "bep", label: "📊 BEP / ROI" },
  { id: "price", label: "📈 Harga" },
  { id: "scale", label: "⚙️ Scaling" },
  { id: "exit", label: "🚪 Exit" },
  { id: "profit", label: "💰 Optimasi" },
  { id: "spot", label: "🗺️ Spot" },
  { id: "rod", label: "🎣 Rod" },
  { id: "meta", label: "🔍 Meta" },
];

function BEPPanel() {
  const [rate, setRate] = useState(100);
  const monthlyOverhead = 116000;
  const dailyOverhead = monthlyOverhead / 30;
  const overheadInP = monthlyOverhead / rate;
  const dailyP = overheadInP / 30;
  const stoneAvg = 125;
  const tumbalPrice = 200;
  const stonesNeeded = overheadInP / stoneAvg;
  const tumbalNeeded = overheadInP / tumbalPrice;
  const stoneBEPPerAcc = stonesNeeded / 10;
  const profitTarget3x = overheadInP * 3;

  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">📊</span>BIAYA TETAP & OVERHEAD BULANAN</div>
        <div className="metric-grid">
          <div className="metric">
            <div className="metric-value primary">116rb</div>
            <div className="metric-label">Overhead/Bulan (IDR)</div>
          </div>
          <div className="metric">
            <div className="metric-value warn">3.867</div>
            <div className="metric-label">Overhead/Hari (IDR)</div>
          </div>
          <div className="metric">
            <div className="metric-value">10</div>
            <div className="metric-label">Total Akun Aktif</div>
          </div>
          <div className="metric">
            <div className="metric-value">387</div>
            <div className="metric-label">Cost/Akun/Hari (IDR)</div>
          </div>
        </div>
        <div className="formula-box">
          Biaya: Rp 116.000/bln<br />
          Daily Break Even: Rp 3.867/hari<br />
          Cost Per Akun/Hari: Rp 387<br />
          <br />
          Struktur: 2× Redfinger × Rp 58.000 = Rp 116.000
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">🔢</span>KALKULATOR BEP INTERAKTIF</div>
        <p style={{fontSize:12, marginBottom:12}}>Sesuaikan rate konversi <strong>1p = X IDR</strong> berdasarkan harga jual aktual di komunitasmu:</p>
        <div className="slider-container">
          <div className="slider-label">
            <span>Rate: 1p = Rp {rate}</span>
            <span style={{color:"#00ff88"}}>Overhead = {Math.round(overheadInP)}p/bulan</span>
          </div>
          <input type="range" min={10} max={500} step={10} value={rate}
            onChange={e => setRate(Number(e.target.value))} />
          <div style={{display:"flex",justifyContent:"space-between",fontSize:10,color:"rgba(150,200,255,0.4)",fontFamily:"Share Tech Mono"}}>
            <span>Rp 10/p</span><span>Rp 250/p</span><span>Rp 500/p</span>
          </div>
        </div>
        <div className="calc-result">
          <strong>📌 OVERHEAD BULANAN:</strong> {Math.round(overheadInP)}p/bulan ({Math.round(dailyP)}p/hari)<br />
          <br />
          <strong>🪨 Dari Evolved Enchant Stone (avg 125p):</strong><br />
          &nbsp;&nbsp;→ BEP: {stonesNeeded.toFixed(1)} stones/bulan total<br />
          &nbsp;&nbsp;→ BEP: {stoneBEPPerAcc.toFixed(2)} stone/bulan per akun<br />
          &nbsp;&nbsp;→ BEP: {(stonesNeeded/30).toFixed(2)} stone/hari (10 akun gabungan)<br />
          <br />
          <strong>🦈 Dari Secret Tumbal (200p):</strong><br />
          &nbsp;&nbsp;→ BEP: {tumbalNeeded.toFixed(1)} secrets/bulan total<br />
          &nbsp;&nbsp;→ BEP: {(tumbalNeeded/10).toFixed(2)} secret/akun/bulan<br />
          <br />
          <strong>🎯 TARGET PROFIT 3× OVERHEAD:</strong><br />
          &nbsp;&nbsp;→ {Math.round(profitTarget3x)}p/bulan = {Math.round(profitTarget3x/30)}p/hari<br />
          &nbsp;&nbsp;→ = {(profitTarget3x/stoneAvg).toFixed(1)} stones/bulan ATAU {(profitTarget3x/tumbalPrice).toFixed(1)} secrets/bulan
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">🎯</span>SKENARIO PROFIT BULANAN</div>
        <table>
          <thead>
            <tr>
              <th>Skenario</th>
              <th>Item/Hari (10 akun)</th>
              <th>Pendapatan/Bln*</th>
              <th>Net Profit*</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["🔴 Merugi", "< 0.3 stone", `< ${Math.round(0.3*30*stoneAvg*rate/1000)}rb`, "Negatif", "danger"],
              ["🟡 BEP", "~0.35 stone", `~${Math.round(stonesNeeded*stoneAvg*rate/1000)}rb`, "±0", "warn"],
              ["🟢 Minimal Profit", "1 stone", `~${Math.round(1*30*stoneAvg*rate/1000)}rb`, `+${Math.round((1*30*stoneAvg*rate-monthlyOverhead)/1000)}rb`, "highlight"],
              ["💎 Target 3×", "3 stone / 2 tumbal", `~${Math.round(profitTarget3x*rate/1000)}rb`, `+${Math.round((profitTarget3x*rate-monthlyOverhead)/1000)}rb`, "highlight"],
            ].map(([s, i, p, n, cls], idx) => (
              <tr key={idx}>
                <td>{s}</td>
                <td>{i}</td>
                <td><span className={cls}>{p}</span></td>
                <td><span className={cls}>{n}</span></td>
                <td><span className={cls}>{cls === "highlight" ? "✅" : cls === "warn" ? "⚠️" : "❌"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="section-note">*Estimasi pada rate 1p = Rp {rate}. Sesuaikan dengan rate aktual.</div>
      </div>

      <div className="alert alert-yellow">
        <span>⚠️</span>
        <div><strong>PENTING:</strong> Biaya variabel (bait, listrik, waktu pengelolaan) belum diperhitungkan. Estimasikan +10-20% dari overhead untuk biaya operasional aktual. Selalu hitung dengan angka konservatif.</div>
      </div>
    </div>
  );
}

function PricePanel() {
  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">📈</span>SIKLUS PASAR: KAPAN HARGA NAIK?</div>
        <table>
          <thead>
            <tr><th>Trigger Event</th><th>Efek Harga</th><th>Window Waktu</th><th>Aksi</th></tr>
          </thead>
          <tbody>
            {[
              ["🔄 Game Update / Patch", "+20% – +60%", "1-3 hari post-update", "HOLD dulu, jual di puncak"],
              ["🎉 Event Musiman", "+15% – +40%", "Selama event berlangsung", "SELL before event ends"],
              ["🌙 Akhir Pekan (Jumat-Minggu)", "+5% – +15%", "48 jam", "Jual Sabtu siang"],
              ["📢 Content Creator Upload", "+30% – +100%", "24-48 jam spike", "Jual saat spike, beli balik setelah turun"],
              ["🚫 Item Dipermanenkan Rare", "+50% – ∞", "Permanent", "HOLD jangka panjang"],
              ["🆕 Spot / Meta Baru Ditemukan", "-10% – -30%", "Segera setelah bocor", "DUMP cepat"],
            ].map(([e, ef, w, a], i) => (
              <tr key={i}>
                <td>{e}</td>
                <td className="warn-text">{ef}</td>
                <td style={{color:"rgba(150,220,255,0.6)",fontSize:11}}>{w}</td>
                <td><span className="highlight">{a}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title"><span className="icon">🚨</span>KAPAN PANIC SELL?</div>
          <ul>
            <li><span className="danger-text">Drop rate item naik</span> tiba-tiba (bocoran update)</li>
            <li>Ada <span className="danger-text">akun farm besar</span> dump stok massal</li>
            <li>Harga turun <span className="danger-text">&gt;20%</span> dalam 3 hari berturut</li>
            <li>Versi item <span className="danger-text">lebih kuat</span> akan dirilis</li>
            <li>Developer <span className="danger-text">announce nerf</span> spot farming</li>
            <li>Supply market <span className="danger-text">&gt;50 listing</span> dengan harga turun</li>
          </ul>
        </div>
        <div className="card">
          <div className="card-title"><span className="icon">💎</span>KAPAN HOLD?</div>
          <ul>
            <li><span className="highlight">Harga stabil</span> 5+ hari, demand tinggi</li>
            <li>Item masuk <span className="highlight">wishlist comunity</span> besar</li>
            <li>Harga sedang di <span className="highlight">bottom cycle</span> (beli, bukan jual)</li>
            <li>Event besar <span className="highlight">akan datang</span> dalam 1-2 minggu</li>
            <li>Supply market <span className="highlight">&lt; 10 listing</span></li>
            <li>Trading forum <span className="highlight">ramai diskusi item</span> ini</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">📉</span>READING MARKET CYCLE (4 FASE)</div>
        <div className="formula-box">
          FASE 1 — ACCUMULATION (Beli) 📦<br />
          → Harga rendah, volume jual sepi, sedikit buyer<br />
          → Ini saat terbaik STOK barang<br />
          <br />
          FASE 2 — MARKUP (Hold-menuju-Sell) 📈<br />
          → Harga mulai naik, ada trigger (event/update)<br />
          → Hold sampai mendekati puncak<br />
          <br />
          FASE 3 — DISTRIBUTION (Jual) 💰<br />
          → Harga di puncak, banyak listing, FOMO buyers aktif<br />
          → Ini waktu DUMP stok habis<br />
          <br />
          FASE 4 — MARKDOWN (Wait) 📉<br />
          → Harga turun, oversupply, panik<br />
          → Tunggu akumulasi ulang di bottom<br />
          <br />
          ⚠️ RULE: Jangan pernah farming heavy saat Fase 3-4. Farm di Fase 1-2.
        </div>
      </div>

      <div className="alert alert-green">
        <span>💡</span>
        <div><strong>TIPS TIMING:</strong> Pantau Discord/grup komunitas Fish It. Biasanya 12-24 jam sebelum update, ada bocoran di komunitas. Itu windowmu untuk positioning stok sebelum harga meledak.</div>
      </div>
    </div>
  );
}

function ScalePanel() {
  const [extraRed, setExtraRed] = useState(1);
  const baseOH = 116000;
  const extraOH = extraRed * 58000;
  const totalOH = baseOH + extraOH;
  const extraAccounts = extraRed * 5;
  const totalAccounts = 10 + extraAccounts;
  const currentProfitPerAcc = 8000; // assumed IDR per account per month
  const newProfit = totalAccounts * currentProfitPerAcc - totalOH;
  const baseProfit = 10 * currentProfitPerAcc - baseOH;

  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">🏪</span>BELI vs BUILD SENDIRI: ANALISIS OPPORTUNITY COST</div>
        <div className="two-col">
          <div>
            <div style={{color:"#00dcff",fontWeight:700,marginBottom:8,fontSize:13}}>🛒 BELI JADI (15rb)</div>
            <div className="formula-box" style={{fontSize:11}}>
              Biaya: Rp 15.000 per akun<br />
              Langsung aktif: Hari 1<br />
              Opportunity cost: Rp 0<br />
              Total cost efektif: Rp 15.000<br />
              <br />
              Mulai profit: Hari ke-1
            </div>
          </div>
          <div>
            <div style={{color:"#ffcc00",fontWeight:700,marginBottom:8,fontSize:13}}>🔨 BUILD SENDIRI (14 Hari)</div>
            <div className="formula-box" style={{fontSize:11}}>
              Biaya material: ~Rp 0-5.000<br />
              Waktu: 14 hari idle<br />
              Opp. cost: 14 hari × profit/hari<br />
              Jika profit/akun = Rp 500/hari:<br />
              → Opp. cost = Rp 7.000<br />
              Total cost efektif: Rp 7.000-12.000
            </div>
          </div>
        </div>
        <div className="alert alert-green" style={{marginTop:12}}>
          <span>✅</span>
          <div><strong>VERDICT:</strong> Build sendiri lebih hemat JIKA kamu punya waktu dan akun pertama sudah profit. Tapi beli jadi (15rb) justified jika kamu ingin scale cepat — time is money. Harga 5rb–10rb? Selalu beli, no brainer. Di harga 15rb, cek dulu apakah ROI &lt; 30 hari.</div>
        </div>

        <div style={{marginTop:16}}>
          <div style={{fontFamily:"Share Tech Mono",fontSize:11,color:"#00dcff",marginBottom:8}}>MATRIX KEPUTUSAN BELI vs BUILD:</div>
          <table>
            <thead><tr><th>Kondisi</th><th>Rekomendasi</th></tr></thead>
            <tbody>
              {[
                ["Harga akun ≤ 10rb", "BELI — selalu worthit"],
                ["Harga akun 10-15rb, kamu idle", "BUILD — hemat 3-8rb"],
                ["Harga akun 10-15rb, market lagi hot", "BELI — kejar momentum"],
                ["Profit per akun < 5rb/bln", "BUILD sendiri, jangan beli mahal"],
                ["Butuh scale dalam 1 minggu", "BELI SEMUA — opportunity cost tinggi"],
              ].map(([c, r], i) => (
                <tr key={i}><td>{c}</td><td className="highlight">{r}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">📡</span>SIMULATOR EKSPANSI REDFINGER</div>
        <p style={{fontSize:12,marginBottom:12}}>Simulasikan penambahan Redfinger (asumsi profit Rp 800/akun/hari = Rp 8.000/akun/bulan):</p>
        <div className="slider-container">
          <div className="slider-label">
            <span>Tambah: {extraRed} Redfinger (+{extraAccounts} akun)</span>
            <span style={{color:"#00ff88"}}>Total: {totalAccounts} akun</span>
          </div>
          <input type="range" min={0} max={5} step={1} value={extraRed}
            onChange={e => setExtraRed(Number(e.target.value))} />
        </div>
        <div className="calc-result">
          <strong>Overhead Baru:</strong> Rp {(totalOH/1000).toFixed(0)}rb/bulan (+ Rp {(extraOH/1000)}rb)<br />
          <strong>Total Akun:</strong> {totalAccounts} akun<br />
          <strong>Gross Revenue (est):</strong> Rp {(totalAccounts * currentProfitPerAcc / 1000).toFixed(0)}rb/bulan<br />
          <strong>Net Profit:</strong> <span style={{color: newProfit > 0 ? "#00ff88" : "#ff4455"}}>Rp {(newProfit/1000).toFixed(0)}rb/bulan</span><br />
          <strong>vs Sekarang:</strong> <span style={{color:"#ffcc00"}}>Delta: {((newProfit - baseProfit)/1000).toFixed(0)}rb/bulan</span>
        </div>
        <div className="alert alert-yellow" style={{marginTop:12}}>
          <span>⚠️</span>
          <div><strong>DIMINISHING RETURNS RISK:</strong> Jika 10 akun sudah flooding market dengan item, menambah 5 akun lagi bisa <strong>turunkan harga jual</strong> sendiri. Monitor volume listing di market sebelum expand. Jika listingmu &gt;30% total supply pasar, tahan ekspansi dulu.</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">⚡</span>KAPAN EKSPANSI WORTHIT?</div>
        <div className="formula-box">
          ATURAN EKSPANSI AMAN:<br />
          1. Net profit bulanan saat ini &gt; 2× biaya Redfinger baru (Rp 58rb)<br />
          2. Market listing item targetmu &lt; 20 per hari<br />
          3. Harga item STABIL atau NAIK 2 minggu terakhir<br />
          4. Ada buyer borongan yang bisa serap supply extra<br />
          5. Kamu punya buffer minimal 2 bulan overhead (Rp 232rb)
        </div>
      </div>
    </div>
  );
}

function ExitPanel() {
  const signals = [
    { level: "🟡 WASPADA", trigger: "Harga turun 10-15% dalam 7 hari", action: "Kurangi farming 50%, jual stok lama" },
    { level: "🟠 SIAGA", trigger: "Dev announce balance patch / drop rate nerf", action: "Jual 70% stok, hold 30% premium" },
    { level: "🔴 DARURAT", trigger: "Harga crash >25% dalam 48 jam", action: "DUMP semua, exit posisi" },
    { level: "🔴 DARURAT", trigger: "Item equivalent baru dirilis dengan drop lebih mudah", action: "Jual semua sebelum pasar realise" },
    { level: "💀 GAME OVER", trigger: "Server event permanent + free item event", action: "Liquidasi semua aset termasuk akun" },
    { level: "💀 GAME OVER", trigger: "Player base menurun drastis (cek concurrent players)", action: "Jual akun, alihkan ke game lain" },
  ];

  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">🚪</span>EXIT SIGNAL MATRIX</div>
        <table>
          <thead>
            <tr><th>Level</th><th>Trigger</th><th>Aksi</th></tr>
          </thead>
          <tbody>
            {signals.map((s, i) => (
              <tr key={i}>
                <td>{s.level}</td>
                <td style={{color:"rgba(200,230,255,0.7)",fontSize:12}}>{s.trigger}</td>
                <td className={s.level.includes("💀") ? "danger-text" : s.level.includes("🔴") ? "danger-text" : s.level.includes("🟠") ? "warn-text" : "warn-text"}>{s.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title"><span className="icon">📊</span>INDIKATOR TEKNIS EXIT</div>
          <ul>
            <li>Market listing naik <strong>&gt;50 item</strong> dalam 1 hari</li>
            <li>Harga bid-ask spread melebar <strong>&gt;30%</strong></li>
            <li>Waktu jual item melambat dari <strong>1 jam → 1 hari</strong></li>
            <li>Buyer aktif turun drastis di forum/Discord</li>
            <li>Item masuk "flooded" list di komunitas</li>
          </ul>
        </div>
        <div className="card">
          <div className="card-title"><span className="icon">🎯</span>STRATEGI EXIT BERTAHAP</div>
          <div className="formula-box" style={{fontSize:11}}>
            Jangan pernah dump 100% sekaligus.<br />
            <br />
            RULE OF 3:<br />
            Jual 33% saat signal Waspada<br />
            Jual 33% saat signal Siaga<br />
            Jual 33% terakhir saat Darurat<br />
            <br />
            → Ini rata-ratakan harga jual dan<br />
            minimalkan dampak dump-mu sendiri.
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">💼</span>STRATEGI MONETISASI ASET SAAT EXIT</div>
        <table>
          <thead><tr><th>Aset</th><th>Cara Jual</th><th>Est. Value</th></tr></thead>
          <tbody>
            {[
              ["Stok Item", "Flood market bertahap (Rule of 3)", "Market price saat exit"],
              ["Akun Elemental", "Jual di forum/komunitas (5-15rb)", "Recovery biaya akuisisi"],
              ["Slot Redfinger", "Cancel subscription", "Stop bleeding overhead"],
              ["Data Farming Log", "Jual sebagai 'panduan farming'", "Bonus passive income"],
            ].map(([a, c, v], i) => (
              <tr key={i}><td>{a}</td><td style={{fontSize:12,color:"rgba(200,230,255,0.7)"}}>{c}</td><td className="highlight">{v}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="alert alert-red">
        <span>🚨</span>
        <div><strong>GOLDEN RULE EXIT:</strong> Set target profit total sejak awal (contoh: "Saya mau profit bersih Rp 500rb dari operasi ini"). Begitu tercapai, evaluasi apakah lanjut atau lock profit. Jangan greedy — pasar game bisa collapse dalam hitungan jam.</div>
      </div>
    </div>
  );
}

function ProfitPanel() {
  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">📦</span>STRATEGI PAKET (BUNDLING)</div>
        <p>Daripada jual satuan, buat paket yang terasa lebih valuable tapi marginmu lebih tinggi:</p>
        <div className="formula-box">
          CONTOH BUNDLING STRATEGY:<br />
          <br />
          Paket "Starter Power" → 3 Enchant Stone + 1 Secret Tumbal<br />
          Harga satuan total: 375p + 200p = 575p<br />
          Harga paket kamu: 520p (diskon 10% tipis)<br />
          Keuntungan: Stok habis lebih cepat, buyer merasa hemat<br />
          <br />
          Paket "Bulk Grinding" → 10 Enchant Stone<br />
          Harga satuan: 1.250p | Harga paket: 1.100p<br />
          Kamu tetap untung: buyer malas nawar per item
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">🤝</span>MENCARI BUYER BORONGAN (WHOLESALE)</div>
        <ul>
          <li><strong>Target:</strong> Cari guild/clan aktif yang butuh upgrade rutin → jadikan mereka buyer tetap dengan harga "harga khusus member"</li>
          <li><strong>Discord hunting:</strong> Masuk server komunitas Fish It, cari channel #trading atau #wtb (want to buy)</li>
          <li><strong>Deal berlangganan:</strong> Tawarkan supply 10 stones/minggu dengan harga lebih murah 5-8% tapi bayar di muka</li>
          <li><strong>Middleman network:</strong> Rekrut reseller kecil yang jual dengan markup ke buyer akhir — kamu fokus produksi</li>
        </ul>
        <div className="alert alert-green" style={{marginTop:12}}>
          <span>💡</span>
          <div><strong>BUYER BORONGAN WORTH IT</strong> jika volume deal ≥ 20% stok bulananmu. Stabilkan arus kas dulu sebelum optimalkan harga.</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">🎭</span>SUPPLY MANAGEMENT (BUKAN MANIPULASI)</div>
        <p style={{fontSize:12,marginBottom:10,color:"rgba(200,230,255,0.5)"}}>Strategi legal untuk menjaga harga tetap optimal:</p>
        <table>
          <thead><tr><th>Teknik</th><th>Cara</th><th>Efek</th></tr></thead>
          <tbody>
            {[
              ["Timed Release", "Jual 2-3 item/hari, bukan sekaligus", "Harga tidak tertekan oleh supply dirimu"],
              ["Market Sensing", "Cek listing sebelum jual, sesuaikan qty", "Jual saat supply rendah → harga lebih tinggi"],
              ["Exclusive Listing", "Jual di forum private/VIP dulu", "Premium buyer bayar lebih, lebih cepat sold"],
              ["Scarcity Positioning", "Frame item sebagai 'stok terbatas minggu ini'", "FOMO buyer percepat keputusan beli"],
            ].map(([t, c, e], i) => (
              <tr key={i}>
                <td className="highlight">{t}</td>
                <td style={{fontSize:11,color:"rgba(200,230,255,0.7)"}}>{c}</td>
                <td style={{fontSize:11}}>{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">💰</span>CARA JUAL DI ATAS HARGA PASAR</div>
        <div className="formula-box">
          1. BRANDING: Beri nama toko/akun jualan yang terpercaya<br />
             → Buyer bayar premium untuk seller terpercaya<br />
          <br />
          2. FAST DELIVERY: Garansi kirim item dalam 5 menit<br />
             → Banyak buyer bayar +5-10% untuk kecepatan<br />
          <br />
          3. SOCIAL PROOF: Screenshot testimoni buyer sebelumnya<br />
             → Kepercayaan = premium pricing<br />
          <br />
          4. EXCLUSIVITY: "Stok untuk 3 buyer pertama minggu ini"<br />
             → Artificial urgency yang nyata jika stok memang terbatas<br />
          <br />
          5. VALUE-ADD: Tawarkan "coaching gratis" farming spot<br />
             → Jual paket: item + info = nilai lebih
        </div>
      </div>
    </div>
  );
}

function SpotPanel() {
  const spots = [
    {
      name: "Ancient Ruin",
      current: true,
      pros: ["Drop Evolved Enchant Stone (100-150p)", "Drop Secret Tumbal (200p)", "Stabil, sudah terbukti", "Cocok untuk Elemental Rod"],
      cons: ["Tidak ada income koin cepat", "Mungkin crowded jika banyak farmer"],
      profitScore: 85,
      speedScore: 60,
      stableScore: 90,
      notes: "Pilihan utama untuk item premium. Worth untuk setup saat ini.",
      verdict: "✅ PERTAHANKAN",
      verdictClass: "highlight",
    },
    {
      name: "Kohana Volcano",
      current: false,
      pros: ["Koin drop rate tinggi", "Cepat grind untuk income harian", "Tidak butuh luck tinggi"],
      cons: ["Item yang drop kurang premium", "Income coin vs item = kurang cocok model bisnis kamu", "Nilai per item lebih rendah"],
      profitScore: 55,
      speedScore: 95,
      stableScore: 70,
      notes: "Cocok untuk farming koin, bukan untuk item flipping model bisnismu.",
      verdict: "⚠️ SITUASIONAL",
      verdictClass: "warn-text",
    },
    {
      name: "Esoteric Depths",
      current: false,
      pros: ["Drop Enchant Stone (potentially higher tier)", "Diversifikasi aset", "Mungkin lebih sedikit farmer"],
      cons: ["Perlu investigasi drop rate aktual", "Mungkin perlu gear berbeda", "Belum terbukti di setup kamu"],
      profitScore: 75,
      speedScore: 65,
      stableScore: 60,
      notes: "Potensial sebagai second spot untuk 2-3 akun, perlu A/B test dulu.",
      verdict: "🔍 INVESTIGASI",
      verdictClass: "primary",
    },
  ];

  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">🗺️</span>PERBANDINGAN SPOT FARMING</div>
        <p style={{fontSize:12,marginBottom:16}}>Analisis profit per hour untuk 10 akun. Skor 1-100 berdasarkan efisiensi relatif untuk model bisnis item-flipping.</p>
        {spots.map((s, i) => (
          <div key={i} style={{marginBottom:20,paddingBottom:20,borderBottom:"1px solid rgba(0,150,200,0.1)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <div style={{fontFamily:"Orbitron",fontSize:13,fontWeight:700,color:s.current?"#00dcff":"#7de8ff"}}>
                {s.name} {s.current && <span style={{fontSize:10,color:"#00ff88",marginLeft:8}}>[AKTIF]</span>}
              </div>
              <span className={s.verdictClass} style={{fontWeight:700,fontSize:12}}>{s.verdict}</span>
            </div>
            {[["Profit Value", s.profitScore],["Farm Speed", s.speedScore],["Stability", s.stableScore]].map(([l, v]) => (
              <div key={l} style={{marginBottom:6}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:10,fontFamily:"Share Tech Mono",color:"rgba(150,220,255,0.5)",marginBottom:2}}>
                  <span>{l}</span><span style={{color:v>80?"#00ff88":v>60?"#ffcc00":"#ff4455"}}>{v}/100</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width:`${v}%`,background:v>80?"linear-gradient(90deg,#00dcff,#00ff88)":v>60?"linear-gradient(90deg,#ffcc00,#ffa500)":"linear-gradient(90deg,#ff4455,#ff6600)"}} />
                </div>
              </div>
            ))}
            <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
              {s.pros.slice(0,2).map((p,j) => <span key={j} className="tag tag-green">✓ {p}</span>)}
              {s.cons.slice(0,1).map((c,j) => <span key={j} className="tag tag-red">✗ {c}</span>)}
            </div>
            <div style={{fontSize:11,color:"rgba(150,200,255,0.6)",marginTop:8,fontStyle:"italic"}}>{s.notes}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">🏆</span>REKOMENDASI ALOKASI 10 AKUN</div>
        <table>
          <thead><tr><th>Akun</th><th>Spot</th><th>Alasan</th></tr></thead>
          <tbody>
            {[
              ["8 akun utama", "Ancient Ruin", "Core income — item premium terbukti"],
              ["2 akun test", "Esoteric Depths", "A/B test drop rate, minimal risk"],
              ["0 akun", "Kohana Volcano", "Tidak match model bisnis item flipping"],
            ].map(([a,s,r],i) => (
              <tr key={i}><td className="highlight">{a}</td><td className="warn-text">{s}</td><td style={{fontSize:12,color:"rgba(200,230,255,0.6)"}}>{r}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="alert alert-green" style={{marginTop:12}}>
          <span>💡</span>
          <div>Jalankan split test selama <strong>2 minggu</strong>. Bandingkan nilai drop per jam antara Ancient Ruin dan Esoteric Depths. Data beats assumption.</div>
        </div>
      </div>
    </div>
  );
}

function RodPanel() {
  const upgradeCostPerAcc = 7000;
  const totalAccounts = 10;
  const totalUpgradeCost = upgradeCostPerAcc * totalAccounts;

  const eleLuck = 1111, diamLuck = 1300;
  const eleSpeed = 130, diamSpeed = 167;

  const luckGain = ((diamLuck - eleLuck) / eleLuck * 100).toFixed(1);
  const speedGain = ((diamSpeed - eleSpeed) / eleSpeed * 100).toFixed(1);
  const weightedGain = (0.65 * parseFloat(luckGain) + 0.35 * parseFloat(speedGain)).toFixed(1);

  const [dailyProfit, setDailyProfit] = useState(5000);
  const additionalDaily = dailyProfit * parseFloat(weightedGain) / 100;
  const roiDays = Math.round(totalUpgradeCost / additionalDaily);

  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">🎣</span>PERBANDINGAN ROD: ELEMENTAL vs DIAMOND</div>
        <table>
          <thead><tr><th>Stat</th><th>Elemental Rod</th><th>Diamond Rod</th><th>Kenaikan</th></tr></thead>
          <tbody>
            <tr>
              <td>🍀 Luck</td>
              <td>{eleLuck}%</td>
              <td className="highlight">{diamLuck}%</td>
              <td className="highlight">+{luckGain}% ↑</td>
            </tr>
            <tr>
              <td>⚡ Speed</td>
              <td>{eleSpeed}%</td>
              <td className="highlight">{diamSpeed}%</td>
              <td className="highlight">+{speedGain}% ↑</td>
            </tr>
            <tr>
              <td>💡 Weighted Efficiency</td>
              <td>Base</td>
              <td className="highlight">+{weightedGain}%</td>
              <td style={{color:"#ffcc00"}}>Luck 65% + Speed 35%</td>
            </tr>
          </tbody>
        </table>
        <div className="formula-box" style={{marginTop:12}}>
          Luck gain: ({diamLuck} - {eleLuck}) / {eleLuck} = +{luckGain}%<br />
          Speed gain: ({diamSpeed} - {eleSpeed}) / {eleSpeed} = +{speedGain}%<br />
          Weighted overall gain = (0.65 × {luckGain}%) + (0.35 × {speedGain}%)<br />
          = {(0.65*parseFloat(luckGain)).toFixed(1)}% + {(0.35*parseFloat(speedGain)).toFixed(1)}% = <strong>+{weightedGain}% efficiency</strong>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">💸</span>KALKULATOR ROI UPGRADE</div>
        <div className="metric-grid">
          <div className="metric">
            <div className="metric-value warn">7rb</div>
            <div className="metric-label">Cost/Akun</div>
          </div>
          <div className="metric">
            <div className="metric-value danger">70rb</div>
            <div className="metric-label">Total (10 akun)</div>
          </div>
          <div className="metric">
            <div className="metric-value primary">{weightedGain}%</div>
            <div className="metric-label">Efisiensi Gain</div>
          </div>
        </div>

        <div className="slider-container" style={{marginTop:12}}>
          <div className="slider-label">
            <span>Daily Profit Saat Ini (IDR)</span>
            <span style={{color:"#00ff88"}}>Rp {dailyProfit.toLocaleString()}/hari</span>
          </div>
          <input type="range" min={1000} max={30000} step={500} value={dailyProfit}
            onChange={e => setDailyProfit(Number(e.target.value))} />
          <div style={{display:"flex",justifyContent:"space-between",fontSize:10,color:"rgba(150,200,255,0.4)",fontFamily:"Share Tech Mono"}}>
            <span>Rp 1.000</span><span>Rp 15.000</span><span>Rp 30.000</span>
          </div>
        </div>

        <div className="calc-result">
          <strong>Daily Profit Saat Ini:</strong> Rp {dailyProfit.toLocaleString()}/hari<br />
          <strong>Tambahan Daily Profit (+{weightedGain}%):</strong> Rp {Math.round(additionalDaily).toLocaleString()}/hari<br />
          <strong>Total Biaya Upgrade:</strong> Rp {totalUpgradeCost.toLocaleString()}<br />
          <strong>ROI Period:</strong> <span style={{color: roiDays < 30 ? "#00ff88" : roiDays < 60 ? "#ffcc00" : "#ff4455"}}>{roiDays} hari</span><br />
          <strong>Verdict:</strong> {roiDays < 30 ? "✅ SANGAT WORTH — upgrade sekarang!" : roiDays < 60 ? "🟡 WORTH — upgrade jika ada budget" : "❌ BELUM WORTH — tingkatkan profit dulu"}
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">📋</span>STRATEGI UPGRADE BERTAHAP</div>
        <div className="formula-box">
          Jangan upgrade semua 10 akun sekaligus!<br />
          <br />
          FASE 1: Upgrade 3 akun terbaik dulu (21rb)<br />
          → Observasi 1 minggu — apakah drop rate meningkat signifikan?<br />
          → Bandingkan log farming dengan 7 akun Elemental<br />
          <br />
          FASE 2: Jika data positif, upgrade 4 akun berikutnya (28rb)<br />
          → Total 7 akun Diamond, 3 masih Elemental<br />
          <br />
          FASE 3: Upgrade sisa 3 akun dari profit akumulasi<br />
          → Bayar upgrade dari hasil upgrade sebelumnya!<br />
          <br />
          Total cost tetap 70rb, tapi risikomu dibagi 3 fase.
        </div>
      </div>

      <div className="alert alert-yellow">
        <span>⚠️</span>
        <div><strong>CATATAN PENTING:</strong> Kenaikan Luck 17% tidak berarti drop rate naik 17% secara linear. Luck biasanya mempengaruhi probabilitas item rare, jadi efek nyata bisa lebih tinggi atau lebih rendah tergantung formula game. <strong>Test dulu sebelum full commit.</strong></div>
      </div>
    </div>
  );
}

function MetaPanel() {
  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">🔍</span>CARA DETEKSI SPOT BARU YANG SEDANG META</div>
        <p style={{marginBottom:12}}>Ada 3 lapisan deteksi: Komunitas, Data, dan Behavioral. Gunakan ketiganya sebelum pivot spot.</p>
        <div className="two-col">
          <div>
            <div style={{color:"#00dcff",fontWeight:700,fontSize:12,marginBottom:8}}>🗣️ LAYER 1: KOMUNITAS SIGNAL</div>
            <ul style={{fontSize:13}}>
              <li>Frekuensi mention spot meningkat di Discord dalam 48 jam</li>
              <li>Ada screenshot farming dengan drop yang unusually tinggi</li>
              <li>Content creator/streamer besar mulai farming di spot itu</li>
              <li>Thread "is X spot still good?" mulai bermunculan</li>
              <li>Harga item dari spot tersebut mulai naik di market</li>
            </ul>
          </div>
          <div>
            <div style={{color:"#00dcff",fontWeight:700,fontSize:12,marginBottom:8}}>📊 LAYER 2: DATA SIGNAL</div>
            <ul style={{fontSize:13}}>
              <li>Volume listing item dari spot itu naik di market</li>
              <li>Harga rata-rata per item dari spot itu naik</li>
              <li>Waktu jual item dari spot itu memendek (terjual lebih cepat)</li>
              <li>Supply item dari spot lain (kompetitor) mulai turun</li>
              <li>Log farmingmu sendiri: drop rate naik tanpa perubahan gear</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">📋</span>TEMPLATE LOG FARMING HARIAN</div>
        <p style={{fontSize:12,marginBottom:12}}>Tracking ini adalah asetmu yang paling berharga. Isi setiap hari:</p>
        <div className="formula-box">
          ═══ LOG HARIAN FISH IT FARMING ═══<br />
          Tanggal: [DATE]  |  Spot: [LOCATION]<br />
          <br />
          📊 OUTPUT:<br />
          → Total sesi: [X jam]<br />
          → Enchant Stone dapat: [X]<br />
          → Secret Tumbal dapat: [X]<br />
          → Item lain notable: [list]<br />
          <br />
          💰 MARKET:<br />
          → Harga jual Stone hari ini: [Xp]<br />
          → Harga jual Tumbal hari ini: [Xp]<br />
          → Item terjual: [Y] | Sisa stok: [Z]<br />
          <br />
          🔎 OBSERVASI:<br />
          → Ada perubahan drop rate? [Ya/Tidak]<br />
          → Kondisi market: [Naik/Turun/Stabil]<br />
          → Anomali yang diperhatikan: [notes]<br />
          ══════════════════════════════════
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">⚡</span>INDIKATOR TEKNIS: SPOT SEDANG META (TERSEMBUNYI)</div>
        <table>
          <thead><tr><th>Indikator</th><th>Nilai Normal</th><th>Nilai Meta</th><th>Aksi</th></tr></thead>
          <tbody>
            {[
              ["Drop per jam", "Baseline kamu", "+20% atau lebih", "🔍 Investigate lanjut"],
              ["Rare item per sesi", "1-2 item", "3+ item", "📣 Spot mungkin buffed"],
              ["Crowd di spot", "Normal", "Tiba-tiba ramai", "⏰ Masuk sebelum terlambat"],
              ["Listing baru di market", "Stabil", "Naik 2× dalam 1 hari", "💰 Harga akan turun: jual cepat"],
              ["Waktu jual item", "2-4 jam", "< 30 menit", "📦 Tingkatkan stok sekarang"],
              ["Discord mention", "< 5/hari", "> 20/hari", "🚀 Meta confirmed"],
            ].map(([ind, n, m, a], i) => (
              <tr key={i}>
                <td>{ind}</td>
                <td style={{color:"rgba(200,230,255,0.5)",fontSize:11}}>{n}</td>
                <td className="highlight">{m}</td>
                <td style={{fontSize:11}}>{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">🎯</span>FIRST-MOVER ADVANTAGE PROTOCOL</div>
        <div className="formula-box">
          Jika semua 3 layer signal menyala bersamaan:<br />
          <br />
          LANGKAH 1 (0-6 jam): Pindahkan 2-3 akun uji ke spot baru<br />
          LANGKAH 2 (6-12 jam): Verifikasi drop rate dengan data aktual<br />
          LANGKAH 3 (12-24 jam): Jika konfirmasi — FULL PIVOT semua akun<br />
          LANGKAH 4 (24-48 jam): Jual stok dengan harga premium SEBELUM<br />
                                   market flooding (karena kamu first mover)<br />
          LANGKAH 5 (48-72 jam): Monitor kapan spot mulai crowded → exit<br />
          <br />
          ⚠️ WINDOW PROFIT: Biasanya hanya 48-96 jam sebelum semua farmer<br />
          sudah pindah dan harga item normalize kembali.
        </div>
      </div>

      <div className="alert alert-green">
        <span>💡</span>
        <div><strong>PRO TIP:</strong> Buat spreadsheet sederhana (Google Sheets) untuk track log harian. Setelah 2-3 minggu, kamu punya data yang cukup untuk detect pola sendiri. Data farmingmu adalah competitive advantage yang tidak dimiliki farmer lain.</div>
      </div>
    </div>
  );
}

const PANELS = {
  bep: BEPPanel,
  price: PricePanel,
  scale: ScalePanel,
  exit: ExitPanel,
  profit: ProfitPanel,
  spot: SpotPanel,
  rod: RodPanel,
  meta: MetaPanel,
};

export default function App() {
  const [activeTab, setActiveTab] = useState("bep");
  const PanelComponent = PANELS[activeTab];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="grid-bg" />
        <div className="scanline" />
        <div className="container">
          <div className="header">
            <div className="badge">⬡ MARKET ANALYSIS REPORT v2.6 ⬡</div>
            <h1>FISH IT FARMING<br />INTELLIGENCE SYSTEM</h1>
            <div className="subtitle">ROBLOX :: ANCIENT RUIN OPERATION :: 10-ACCOUNT GRID</div>
          </div>

          <div style={{display:"flex",gap:12,marginBottom:20,flexWrap:"wrap"}}>
            {[
              {label:"Overhead/Bln",val:"116rb",color:"#ffcc00"},
              {label:"Total Akun",val:"10",color:"#00dcff"},
              {label:"Target Item",val:"Enchant+Tumbal",color:"#00ff88"},
              {label:"Status",val:<><span className="dot" style={{color:"#00ff88"}} />  AKTIF</>,color:"#00ff88"},
            ].map((m,i) => (
              <div key={i} style={{flex:1,minWidth:100,background:"rgba(0,20,35,0.85)",border:"1px solid rgba(0,180,220,0.2)",padding:"10px 14px"}}>
                <div style={{fontSize:9,fontFamily:"Share Tech Mono",color:"rgba(150,220,255,0.4)",letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>{m.label}</div>
                <div style={{fontFamily:"Orbitron",fontSize:14,fontWeight:700,color:m.color}}>{m.val}</div>
              </div>
            ))}
          </div>

          <div className="tabs">
            {TABS.map(t => (
              <button key={t.id} className={`tab ${activeTab === t.id ? "active" : ""}`}
                onClick={() => setActiveTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="panel active">
            <PanelComponent />
          </div>

          <div style={{textAlign:"center",marginTop:24,fontFamily:"Share Tech Mono",fontSize:10,color:"rgba(150,200,255,0.25)",letterSpacing:2}}>
            FISH IT MARKET ANALYSIS // GENERATED FOR PROFESSIONAL FARMING OPERATION // ALL FIGURES ARE ESTIMATES
          </div>
        </div>
      </div>
    </>
  );
}
