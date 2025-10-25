// Simple particles + aurora background + staking simulation + wallet connect + rotating taglines

// Rotate taglines (formal, futuristic, short)
const taglines = [
  "The Next Evolution of Decentralized Finance.",
  "Where the Future of DeFi Begins.",
  "Powered by Decentralization."
];
let taglineIdx = 0;
const taglineEl = document.getElementById('tagline');
if (taglineEl) {
  setInterval(()=>{
    taglineIdx = (taglineIdx+1) % taglines.length;
    taglineEl.style.opacity = 0;
    setTimeout(()=>{
      taglineEl.innerText = taglines[taglineIdx];
      taglineEl.style.opacity = 1;
    }, 300);
  }, 4200);
}

// Particles (simple canvas starfield)
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;
const stars = [];
const num = Math.round((w*h)/8000);
for(let i=0;i<num;i++){
  stars.push({x:Math.random()*w, y:Math.random()*h, r: Math.random()*1.2, o: Math.random()*0.8+0.2});
}
function resize(){
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
let t = 0;
function draw(){
  ctx.clearRect(0,0,w,h);
  // subtle moving stars
  for(let s of stars){
    const x = (s.x + Math.sin((t/2000)+s.o)*20) % w;
    const y = (s.y + Math.cos((t/1500)+s.o)*10) % h;
    ctx.beginPath();
    ctx.globalAlpha = s.o;
    ctx.fillStyle = '#dbeafe';
    ctx.arc(x,y,s.r,0,Math.PI*2);
    ctx.fill();
  }
  t += 16;
  requestAnimationFrame(draw);
}
draw();

// Wallet connect (ethers simple)
const connectBtn = document.getElementById('connectWallet');
if (connectBtn) {
  connectBtn.addEventListener('click', async ()=>{
    if (window.ethereum) {
      try{
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send('eth_requestAccounts', []);
        alert('Wallet connected: ' + accounts[0]);
      }catch(e){ alert('Failed to connect wallet'); }
    } else {
      alert('Metamask not found');
    }
  });
}

// Staking simulation + Chart.js
const simulateBtn = document.getElementById('simulateBtn');
const ctxChart = document.getElementById('apyChart').getContext('2d');
let chart = null;
if (simulateBtn) {
  simulateBtn.addEventListener('click', ()=>{
    const amount = parseFloat(document.getElementById('amount').value);
    const months = parseInt(document.getElementById('months').value);
    if (!amount || !months || amount<=0 || months<=0){ document.getElementById('result').innerText = 'Enter valid amount and months.'; return; }
    const apy = 0.12;
    const monthly = apy/12;
    const labels = [];
    const data = [];
    for(let i=1;i<=months;i++){
      labels.push('M' + i);
      data.push(+(amount * Math.pow(1+monthly, i)).toFixed(4));
    }
    const final = data[data.length-1];
    const reward = final - amount;
    document.getElementById('result').innerHTML = 'Estimated reward: <strong style="color:#5eead4">' + reward.toFixed(4) + ' AURORA</strong>';

    if (chart) chart.destroy();
    chart = new Chart(ctxChart, {
      type: 'line',
      data: { labels, datasets:[{ label:'Accumulated (AURORA)', data, borderColor:'#5eead4', backgroundColor:'rgba(94,234,212,0.08)', tension:0.3, fill:true }] },
      options: { plugins:{ legend:{ labels:{ color:'#cbd5e1' } } }, scales:{ x:{ ticks:{ color:'#94a3b8' } }, y:{ ticks:{ color:'#94a3b8' } } } }
    });
  });
}

// initial year
document.getElementById('year').innerText = new Date().getFullYear();
