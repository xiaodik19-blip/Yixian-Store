import { useState, useEffect } from "react";

const WA = "6285187283615";
const waOrder = (name) => `https://wa.me/${WA}?text=${encodeURIComponent(`bang beli aplikasi premium ${name}`)}`;
const waContact = `https://wa.me/${WA}`;
const fmt = (n) => "Rp " + n.toLocaleString("id-ID");
const IH = (domain) => `https://icon.horse/icon/${domain}`;

const BADGE_STYLE = {
  HOT:  { bg:"#FEE2E2", color:"#EF4444" },
  AUTO: { bg:"#D1FAE5", color:"#059669" },
  SMART:{ bg:"#DBEAFE", color:"#2563EB" },
  NEW:  { bg:"#EDE9FE", color:"#7C3AED" },
  TOP:  { bg:"#FEF3C7", color:"#D97706" },
};

const CAT_COLORS = {
  Desain:"#7C3AED", Streaming:"#EC4899", Music:"#3B82F6",
  Gaming:"#8B5CF6", "AI Tool":"#10B981",
  Editing:"#6366F1", Document:"#14B8A6", Buku:"#F97316"
};

const PRODUCTS = [
  // ── DESAIN ──────────────────────────────────────────────────
  { id:1, name:"Alight Motion",   cat:"Desain",    sub:"Premium Editing",
    logo:IH("alightmotion.com"),  iconBg:"#0D1117", icon:"🌊", iconFg:"#00E676", badge:"HOT",
    pkgs:[
      {id:1,name:"AM Exp Agustus 2026",       stock:0,   disc:100,orig:175000, sale:450},
      {id:2,name:"AM Exp Januari 2027",        stock:387, disc:100,orig:175000, sale:650},
      {id:3,name:"10 Akun AM Exp Jan 2027",    stock:8,   disc:99, orig:535000, sale:4000},
      {id:4,name:"25 Akun AM Exp Jan 2027",    stock:18,  disc:99, orig:1750000,sale:9000},
    ]},
  { id:2, name:"CapCut Pro",       cat:"Desain",    sub:"Harga Termurah",
    logo:IH("capcut.com"),         iconBg:"#111827", icon:"✂", iconFg:"#fff",    badge:"AUTO",
    pkgs:[
      {id:1,name:"CapCut Pro 1 Bulan",          stock:55,  disc:96, orig:89000,  sale:3000},
    ]},
  { id:3, name:"Canva Pro",        cat:"Desain",    sub:"Template Premium",
    logo:IH("canva.com"),          iconBg:"#00C4CC", icon:"C", iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"Canva Pro 1 Bulan",            stock:100, disc:90, orig:120000, sale:12000},
      {id:2,name:"Canva Pro 1 Tahun",            stock:50,  disc:91, orig:500000, sale:45000},
    ]},
  { id:4, name:"Picsart Premium",  cat:"Desain",    sub:"Edit Foto & Video",
    logo:IH("picsart.com"),        iconBg:"#FF2D55", icon:"P", iconFg:"#fff",    badge:"NEW",
    pkgs:[
      {id:1,name:"Picsart Premium 1 Bulan",      stock:60,  disc:88, orig:89000,  sale:10000},
      {id:2,name:"Picsart Premium 1 Tahun",      stock:30,  disc:90, orig:890000, sale:89000},
    ]},

  // ── STREAMING ────────────────────────────────────────────────
  { id:5, name:"Netflix 4K",       cat:"Streaming", sub:"Stream 4K",
    logo:IH("netflix.com"),        iconBg:"#141414", icon:"N", iconFg:"#E50914", badge:null,
    pkgs:[
      {id:1,name:"Netflix 1 Bulan",              stock:40,  disc:80, orig:186000, sale:35000},
      {id:2,name:"Netflix 3 Bulan",              stock:20,  disc:82, orig:558000, sale:99000},
      {id:3,name:"Netflix 1 Tahun",              stock:10,  disc:83, orig:2232000,sale:380000},
    ]},
  { id:6, name:"Viu Premium",      cat:"Streaming", sub:"Nonton Drakor",
    logo:IH("viu.com"),            iconBg:"#F5A623", icon:"▶", iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"Viu Premium 1 Bulan",          stock:60,  disc:75, orig:40000,  sale:10000},
      {id:2,name:"Viu Premium 1 Tahun",          stock:25,  disc:78, orig:480000, sale:105000},
    ]},
  { id:7, name:"YouTube Premium",  cat:"Streaming", sub:"Nonton Video",
    logo:IH("youtube.com"),        iconBg:"#FF0000", icon:"▶", iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"YouTube Premium 1 Bulan",      stock:80,  disc:80, orig:79000,  sale:15000},
      {id:2,name:"YouTube Premium 1 Tahun",      stock:35,  disc:82, orig:948000, sale:170000},
    ]},
  { id:8, name:"Prime Video",      cat:"Streaming", sub:"Amazon Original",
    logo:IH("primevideo.com"),     iconBg:"#00A8E1", icon:"▶", iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"Prime Video 1 Bulan",          stock:35,  disc:83, orig:69000,  sale:12000},
      {id:2,name:"Prime Video 1 Tahun",          stock:15,  disc:85, orig:828000, sale:125000},
    ]},
  { id:9, name:"Vidio.com",        cat:"Streaming", sub:"Nonton Bola",
    logo:IH("vidio.com"),          iconBg:"#FF6B35", icon:"⚽",iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"Vidio Premier 1 Bulan",        stock:50,  disc:78, orig:79000,  sale:17000},
      {id:2,name:"Vidio Premier 1 Tahun",        stock:25,  disc:80, orig:948000, sale:190000},
    ]},
  { id:10,name:"WeTV Premium",     cat:"Streaming", sub:"Drama Asia",
    logo:IH("wetv.vip"),           iconBg:"#FF6030", icon:"W", iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"WeTV Premium 1 Bulan",         stock:70,  disc:82, orig:40000,  sale:7000},
      {id:2,name:"WeTV Premium 3 Bulan",         stock:35,  disc:83, orig:120000, sale:20000},
      {id:3,name:"WeTV Premium 1 Tahun",         stock:18,  disc:85, orig:480000, sale:72000},
    ]},
  { id:11,name:"Crunchyroll",      cat:"Streaming", sub:"Nonton Anime",
    logo:IH("crunchyroll.com"),    iconBg:"#F47521", icon:"🍊",iconFg:"#fff",    badge:"TOP",
    pkgs:[
      {id:1,name:"Crunchyroll Fan 1 Bulan",      stock:45,  disc:80, orig:99000,  sale:20000},
      {id:2,name:"Crunchyroll Mega Fan 1 Bulan", stock:30,  disc:82, orig:139000, sale:25000},
      {id:3,name:"Crunchyroll Mega Fan 1 Tahun", stock:15,  disc:84, orig:1668000,sale:265000},
    ]},
  { id:12,name:"bstation",         cat:"Streaming", sub:"Bilibili Internasional",
    logo:IH("bilibili.tv"),        iconBg:"#00BAFF", icon:"B", iconFg:"#fff",    badge:"NEW",
    pkgs:[
      {id:1,name:"bstation Premium 1 Bulan",     stock:80,  disc:85, orig:50000,  sale:7500},
      {id:2,name:"bstation Premium 1 Tahun",     stock:40,  disc:87, orig:600000, sale:78000},
    ]},
  { id:13,name:"Donghua Hub",      cat:"Streaming", sub:"Donghua Streaming",
    logo:null,                     iconBg:"#1A1A2E", icon:"🐉",iconFg:"#E94560", badge:"NEW",
    pkgs:[
      {id:1,name:"Donghua Hub Premium 1 Bulan",  stock:100, disc:90, orig:50000,  sale:5000},
      {id:2,name:"Donghua Hub Premium 1 Tahun",  stock:50,  disc:92, orig:600000, sale:48000},
    ]},
  { id:14,name:"Youku VIP",        cat:"Streaming", sub:"Drama & Film China",
    logo:IH("youku.com"),          iconBg:"#1677FF", icon:"Y", iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"Youku VIP 1 Bulan",            stock:50,  disc:80, orig:45000,  sale:9000},
      {id:2,name:"Youku VIP 1 Tahun",            stock:25,  disc:83, orig:540000, sale:92000},
    ]},
  { id:15,name:"iQIYI VIP",        cat:"Streaming", sub:"Film & Series China",
    logo:IH("iq.com"),             iconBg:"#00BE06", icon:"i", iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"iQIYI VIP 1 Bulan",            stock:60,  disc:84, orig:45000,  sale:7000},
      {id:2,name:"iQIYI VIP 1 Tahun",            stock:28,  disc:86, orig:540000, sale:75000},
    ]},

  // ── MUSIC ────────────────────────────────────────────────────
  { id:16,name:"Spotify Premium",  cat:"Music",     sub:"Tanpa Iklan",
    logo:IH("spotify.com"),        iconBg:"#191414", icon:"♪", iconFg:"#1DB954", badge:null,
    pkgs:[
      {id:1,name:"Spotify Premium 1 Bulan",      stock:120, disc:70, orig:54990,  sale:16000},
      {id:2,name:"Spotify Premium 3 Bulan",      stock:60,  disc:73, orig:164970, sale:44000},
      {id:3,name:"Spotify Premium 1 Tahun",      stock:30,  disc:75, orig:659880, sale:165000},
    ]},

  // ── GAMING ───────────────────────────────────────────────────
  { id:17,name:"Discord Nitro",    cat:"Gaming",    sub:"Boost Server",
    logo:IH("discord.com"),        iconBg:"#5865F2", icon:"🎮",iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"Discord Nitro 1 Bulan",        stock:40,  disc:85, orig:130000, sale:20000},
      {id:2,name:"Discord Nitro 1 Tahun",        stock:20,  disc:87, orig:1560000,sale:200000},
    ]},

  // ── AI TOOL ──────────────────────────────────────────────────
  { id:18,name:"ChatGPT & Gemini", cat:"AI Tool",   sub:"Pintar & Cepat",
    logo:IH("openai.com"),         iconBg:"#202123", icon:"✦", iconFg:"#10A37F", badge:"SMART",
    pkgs:[
      {id:1,name:"ChatGPT Plus 1 Bulan",         stock:45,  disc:88, orig:280000, sale:35000},
      {id:2,name:"Gemini Advanced 1 Bulan",      stock:30,  disc:85, orig:180000, sale:27000},
      {id:3,name:"Bundle ChatGPT+Gemini 1 Bulan",stock:20,  disc:89, orig:460000, sale:50000},
    ]},
  { id:19,name:"Perplexity Pro",   cat:"AI Tool",   sub:"AI Search Engine",
    logo:IH("perplexity.ai"),      iconBg:"#1A1A2E", icon:"P", iconFg:"#20C997", badge:"NEW",
    pkgs:[
      {id:1,name:"Perplexity Pro 1 Bulan",       stock:35,  disc:85, orig:200000, sale:30000},
      {id:2,name:"Perplexity Pro 1 Tahun",       stock:18,  disc:87, orig:2400000,sale:312000},
    ]},

  // ── EDITING ──────────────────────────────────────────────────
  { id:20,name:"Remini Pro",       cat:"Editing",   sub:"Perjelas Foto AI",
    logo:IH("remini.ai"),          iconBg:"#6366F1", icon:"✨",iconFg:"#fff",    badge:"HOT",
    pkgs:[
      {id:1,name:"Remini Pro 1 Minggu",          stock:90,  disc:85, orig:45000,  sale:6500},
      {id:2,name:"Remini Pro 1 Bulan",           stock:55,  disc:86, orig:89000,  sale:12000},
      {id:3,name:"Remini Pro 1 Tahun",           stock:25,  disc:88, orig:890000, sale:107000},
    ]},
  { id:21,name:"Wink",             cat:"Editing",   sub:"HD Beauty Cam",
    logo:IH("winkapp.me"),         iconBg:"#111111", icon:"😉",iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"Wink Premium 1 Bulan",         stock:70,  disc:88, orig:79000,  sale:9000},
      {id:2,name:"Wink Premium 1 Tahun",         stock:30,  disc:90, orig:948000, sale:95000},
    ]},

  // ── DOCUMENT ─────────────────────────────────────────────────
  { id:22,name:"Scribd",           cat:"Document",  sub:"Akses Premium",
    logo:IH("scribd.com"),         iconBg:"#1E7B85", icon:"S", iconFg:"#fff",    badge:null,
    pkgs:[
      {id:1,name:"Scribd Premium 1 Bulan",       stock:45,  disc:82, orig:120000, sale:22000},
      {id:2,name:"Scribd Premium 1 Tahun",       stock:20,  disc:84, orig:1440000,sale:230000},
    ]},

  // ── BUKU ─────────────────────────────────────────────────────
  { id:23,name:"Wibuku Premium",   cat:"Buku",      sub:"Buku Digital Indonesia",
    logo:IH("wibuku.com"),         iconBg:"#F97316", icon:"📚",iconFg:"#fff",    badge:"NEW",
    pkgs:[
      {id:1,name:"Wibuku Premium 1 Bulan",       stock:80,  disc:75, orig:40000,  sale:10000},
      {id:2,name:"Wibuku Premium 1 Tahun",       stock:40,  disc:78, orig:480000, sale:105000},
    ]},
];

const CATEGORIES = ["Semua","Desain","Streaming","Music","Gaming","AI Tool","Editing","Document","Buku"];

const OTHER_SERVICES = [
  { icon:"💬", label:"WhatsApp",      desc:"Nokos Semua Negara", color:"#25D366", msg:"bang mau nokos WA" },
  { icon:"🎮", label:"Top Up Game",   desc:"Top Up Semua Game",  color:"#5865F2", msg:"bang mau top up game" },
  { icon:"🎟️", label:"Top Up Voucher",desc:"Top Up Voucher",     color:"#F59E0B", msg:"bang mau top up voucher" },
  { icon:"🟥", label:"Top Up Robux",  desc:"Top Up Robux",       color:"#E50914", msg:"bang mau top up robux" },
];

/* ─── AppIcon ─────────────────────────────────────────────────── */
function AppIcon({ product, size = 110 }) {
  const [err, setErr] = useState(false);
  const r = Math.round(size * 0.22);
  if (product.logo && !err) {
    return (
      <div style={{ width:size, height:size, borderRadius:r, overflow:"hidden",
        background:product.iconBg, flexShrink:0, boxShadow:"0 2px 8px rgba(0,0,0,0.12)" }}>
        <img src={product.logo} alt={product.name} onError={()=>setErr(true)}
          style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
      </div>
    );
  }
  return (
    <div style={{ width:size, height:size, background:product.iconBg, borderRadius:r,
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:size*0.38, color:product.iconFg, fontWeight:900, flexShrink:0,
      boxShadow:"0 2px 8px rgba(0,0,0,0.12)" }}>
      {product.icon}
    </div>
  );
}

/* ─── ProductCard ─────────────────────────────────────────────── */
function ProductCard({ product, onClick }) {
  const cc = CAT_COLORS[product.cat] || "#7C3AED";
  const bs = product.badge ? BADGE_STYLE[product.badge] : null;
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:"#fff", borderRadius:20, padding:16, cursor:"pointer",
        boxShadow: hov?"0 10px 28px rgba(124,58,237,0.14)":"0 2px 10px rgba(0,0,0,0.06)",
        border: hov?"1.5px solid #C4B5FD":"1.5px solid #F0F0F5",
        transform: hov?"translateY(-4px)":"none", transition:"all .2s", position:"relative" }}>
      {bs && (
        <div style={{ position:"absolute",top:10,right:10,background:bs.bg,color:bs.color,
          fontSize:9,fontWeight:800,padding:"3px 8px",borderRadius:20,letterSpacing:0.5,zIndex:1 }}>
          {product.badge}
        </div>
      )}
      <div style={{ display:"flex",justifyContent:"center",marginBottom:14 }}>
        <AppIcon product={product} size={110} />
      </div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:10,fontWeight:700,color:cc,textTransform:"uppercase",letterSpacing:1,marginBottom:4 }}>{product.cat}</div>
        <div style={{ fontWeight:700,fontSize:15,color:"#1A1A2E",marginBottom:2 }}>{product.name}</div>
        <div style={{ fontSize:12,color:"#9CA3AF" }}>{product.sub}</div>
      </div>
    </div>
  );
}

/* ─── PackagesPage ────────────────────────────────────────────── */
function PackagesPage({ product, onBack }) {
  const cc = CAT_COLORS[product.cat] || "#7C3AED";
  return (
    <div style={{ minHeight:"100vh", background:"#F5F6FA" }}>
      {/* Nav */}
      <nav style={{ background:"#fff",borderBottom:"1px solid #F0F0F5",padding:"0 16px",
        display:"flex",alignItems:"center",justifyContent:"space-between",height:60,
        position:"sticky",top:0,zIndex:50 }}>
        <div style={{ display:"flex",alignItems:"center",gap:8 }}>
          <div style={{ width:32,height:32,background:"linear-gradient(135deg,#7C3AED,#A855F7)",
            borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:16,fontWeight:900,color:"#fff" }}>Y</div>
          <span style={{ fontWeight:800,fontSize:16,color:"#7C3AED" }}>Yixian Store</span>
        </div>
        <button onClick={onBack} style={{ display:"flex",alignItems:"center",gap:6,
          background:"#F5F6FA",border:"1.5px solid #E5E7EB",borderRadius:20,padding:"7px 16px",
          cursor:"pointer",fontSize:13,fontWeight:700,color:"#374151",fontFamily:"inherit" }}>
          ← Kembali
        </button>
      </nav>

      <div style={{ padding:"20px 16px",maxWidth:600,margin:"0 auto" }}>
        {/* Product header */}
        <div style={{ background:"#fff",borderRadius:20,padding:18,marginBottom:20,
          display:"flex",alignItems:"center",gap:16,boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
          <AppIcon product={product} size={68} />
          <div>
            <div style={{ fontSize:10,fontWeight:700,color:cc,textTransform:"uppercase",letterSpacing:1 }}>{product.cat}</div>
            <div style={{ fontWeight:800,fontSize:20,color:"#1A1A2E" }}>{product.name}</div>
            <div style={{ fontSize:13,color:"#9CA3AF" }}>{product.sub}</div>
          </div>
        </div>

        <div style={{ textAlign:"center",fontSize:10,fontWeight:800,color:"#9CA3AF",
          letterSpacing:2,textTransform:"uppercase",marginBottom:16 }}>
          PILIH PAKET {product.name.toUpperCase()}
        </div>

        {/* Package grid */}
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
          {product.pkgs.map(pkg => {
            const habis = pkg.stock === 0;
            return (
              <div key={pkg.id} style={{ background:"#fff",borderRadius:18,padding:"16px 14px",
                border:"1.5px solid #F0F0F5",opacity:habis?0.55:1,
                boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
                {/* Badges */}
                <div style={{ display:"flex",gap:4,marginBottom:12,flexWrap:"wrap" }}>
                  {habis ? (
                    <span style={{ background:"#F3F4F6",color:"#9CA3AF",fontSize:9,fontWeight:700,padding:"3px 8px",borderRadius:20 }}>HABIS</span>
                  ) : (<>
                    <span style={{ background:"#D1FAE5",color:"#065F46",fontSize:9,fontWeight:700,padding:"3px 7px",borderRadius:20 }}>ADA {pkg.stock}</span>
                    <span style={{ background:"#FEE2E2",color:"#B91C1C",fontSize:9,fontWeight:700,padding:"3px 7px",borderRadius:20 }}>{pkg.disc}% OFF</span>
                  </>)}
                </div>
                {/* Icon */}
                <div style={{ display:"flex",justifyContent:"center",marginBottom:12 }}>
                  <AppIcon product={product} size={68} />
                </div>
                {/* Info */}
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:9,fontWeight:700,color:cc,textTransform:"uppercase",letterSpacing:0.8,marginBottom:3 }}>{product.name}</div>
                  <div style={{ fontWeight:700,fontSize:12,color:"#1A1A2E",marginBottom:6,lineHeight:1.3 }}>{pkg.name}</div>
                  <div style={{ fontSize:11,color:"#D1D5DB",textDecoration:"line-through",marginBottom:2 }}>{fmt(pkg.orig)}</div>
                  <div style={{ fontWeight:800,fontSize:20,color:habis?"#9CA3AF":cc,marginBottom:10 }}>{fmt(pkg.sale)}</div>
                  {!habis && (
                    <button onClick={()=>window.open(waOrder(pkg.name),"_blank")}
                      style={{ width:"100%",padding:"9px 0",
                        background:`linear-gradient(135deg,${cc},${cc}CC)`,
                        color:"#fff",border:"none",borderRadius:10,fontWeight:700,
                        fontSize:13,cursor:"pointer",fontFamily:"inherit" }}>
                      Beli
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* WA CTA */}
        <div style={{ marginTop:20,background:"#F0FDF4",border:"1px solid #BBF7D0",
          borderRadius:16,padding:16,textAlign:"center" }}>
          <div style={{ fontSize:13,color:"#15803D",fontWeight:600,marginBottom:8 }}>Ada pertanyaan? Hubungi kami!</div>
          <button onClick={()=>window.open(waContact,"_blank")}
            style={{ background:"#25D366",color:"#fff",border:"none",borderRadius:10,
              padding:"10px 24px",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit" }}>
            💬 Chat WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Main App ────────────────────────────────────────────────── */
export default function App() {
  const [view, setView]       = useState("home");
  const [selected, setSelected] = useState(null);
  const [cat, setCat]         = useState("Semua");
  const [search, setSearch]   = useState("");
  const [invoice, setInvoice] = useState("");
  const [stBtn, setStBtn]     = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser]       = useState(null);
  const [form, setForm]       = useState({name:"",email:"",pass:""});
  const [tab, setTab]         = useState("masuk");
  const [toast, setToast]     = useState(null);

  const showToast = (m) => { setToast(m); setTimeout(()=>setToast(null),2500); };

  useEffect(()=>{
    const fn = () => setStBtn(window.scrollY > 300);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  },[]);

  const openProd = (p) => { setSelected(p); setView("packages"); window.scrollTo(0,0); };
  const goHome   = () => { setView("home"); setSelected(null); };

  const filtered = PRODUCTS.filter(p =>
    (cat==="Semua" || p.cat===cat) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) ||
     p.cat.toLowerCase().includes(search.toLowerCase()))
  );

  if (view==="packages" && selected) return <PackagesPage product={selected} onBack={goHome}/>;

  return (
    <div style={{ fontFamily:"'Plus Jakarta Sans','Nunito',sans-serif",background:"#F5F6FA",minHeight:"100vh",color:"#1A1A2E" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#F5F6FA}
        ::-webkit-scrollbar-thumb{background:#C4B5FD;border-radius:3px}
        .overlay{position:fixed;inset:0;background:rgba(0,0,0,0.45);backdrop-filter:blur(5px);z-index:100;display:flex;align-items:center;justify-content:center;animation:fadeIn .2s}
        .modal{background:#fff;border-radius:24px;padding:28px;width:calc(100% - 32px);max-width:420px;animation:slideUp .25s ease}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes toastIn{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}
        .inp{width:100%;padding:11px 14px;border:1.5px solid #E5E7EB;border-radius:12px;font-family:inherit;font-size:14px;outline:none;transition:border .2s;background:#F9FAFB;color:#1A1A2E}
        .inp:focus{border-color:#7C3AED;background:#fff}
        .catbtn{padding:8px 18px;border-radius:20px;border:1.5px solid #E5E7EB;cursor:pointer;font-family:inherit;font-size:13px;font-weight:600;transition:all .2s;background:#fff;color:#6B7280;white-space:nowrap;flex-shrink:0}
        .catbtn.act{background:linear-gradient(135deg,#7C3AED,#A855F7);border-color:transparent;color:#fff;box-shadow:0 4px 12px rgba(124,58,237,0.25)}
        .catbtn:not(.act):hover{border-color:#A855F7;color:#7C3AED}
        .cats::-webkit-scrollbar{display:none}
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ background:"#fff",borderBottom:"1px solid #F0F0F5",padding:"0 20px",position:"sticky",top:0,zIndex:50 }}>
        <div style={{ maxWidth:720,margin:"0 auto",height:58,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <div style={{ display:"flex",alignItems:"center",gap:10 }}>
            <div style={{ width:36,height:36,background:"linear-gradient(135deg,#7C3AED,#A855F7)",borderRadius:10,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#fff" }}>Y</div>
            <span style={{ fontWeight:800,fontSize:17,color:"#7C3AED" }}>Yixian Store</span>
          </div>
          {user ? (
            <div style={{ display:"flex",alignItems:"center",gap:8,background:"#F5F3FF",borderRadius:20,padding:"6px 14px" }}>
              <div style={{ width:26,height:26,background:"linear-gradient(135deg,#7C3AED,#A855F7)",borderRadius:"50%",
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"#fff" }}>
                {user.name[0].toUpperCase()}
              </div>
              <span style={{ fontSize:13,fontWeight:700,color:"#7C3AED" }}>{user.name}</span>
              <button onClick={()=>setUser(null)} style={{ background:"none",border:"none",cursor:"pointer",fontSize:11,color:"#9CA3AF",fontFamily:"inherit" }}>Keluar</button>
            </div>
          ) : (
            <button onClick={()=>setLoginOpen(true)} style={{ background:"linear-gradient(135deg,#7C3AED,#A855F7)",
              color:"#fff",border:"none",borderRadius:20,padding:"8px 22px",fontWeight:700,fontSize:14,
              cursor:"pointer",fontFamily:"inherit",boxShadow:"0 4px 12px rgba(124,58,237,0.25)" }}>Login</button>
          )}
        </div>
      </nav>

      <div style={{ maxWidth:720,margin:"0 auto",padding:"0 16px" }}>

        {/* ── HERO ── */}
        <div style={{ paddingTop:32,paddingBottom:20 }}>
          <h1 style={{ fontSize:28,fontWeight:900,lineHeight:1.2,marginBottom:10,letterSpacing:-0.8 }}>
            Beli Apps Prem,{" "}
            <span style={{ background:"linear-gradient(135deg,#7C3AED,#A855F7)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>
              Gak Harus Mahal.
            </span>
          </h1>
          <p style={{ color:"#6B7280",fontSize:14,lineHeight:1.7,marginBottom:22 }}>
            Dapatkan harga distributor yang <strong style={{color:"#1A1A2E"}}>super hemat untuk dipakai sendiri</strong>, dan auto cuan kalau dijual lagi. Modal receh, untung berlimpah!
          </p>
          {/* Invoice */}
          <div style={{ display:"flex",gap:8,marginBottom:12 }}>
            <div style={{ flex:1,display:"flex",alignItems:"center",gap:10,background:"#fff",
              border:"1.5px solid #E5E7EB",borderRadius:14,padding:"10px 14px" }}>
              <span>🧾</span>
              <input className="inp" style={{ border:"none",background:"transparent",padding:0,fontSize:14 }}
                placeholder="Cek Kode Invoice..." value={invoice} onChange={e=>setInvoice(e.target.value)}/>
            </div>
            <button onClick={()=>{ if(invoice) window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`bang cek invoice ${invoice}`)}`,"_blank"); else showToast("Masukkan kode invoice!"); }}
              style={{ padding:"10px 20px",background:"#F5F3FF",color:"#7C3AED",border:"1.5px solid #DDD6FE",
                borderRadius:14,fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"inherit" }}>Cek</button>
          </div>
          {/* Search */}
          <div style={{ display:"flex",alignItems:"center",gap:10,background:"#fff",
            border:"1.5px solid #E5E7EB",borderRadius:14,padding:"10px 14px" }}>
            <span style={{ color:"#9CA3AF" }}>🔍</span>
            <input className="inp" style={{ border:"none",background:"transparent",padding:0,fontSize:14 }}
              placeholder="Cari aplikasi, musik, atau video..." value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
        </div>

        {/* ── CATEGORIES ── */}
        <div className="cats" style={{ display:"flex",gap:8,overflowX:"auto",paddingBottom:12,marginBottom:20 }}>
          {CATEGORIES.map(c=>(
            <button key={c} className={`catbtn${cat===c?" act":""}`} onClick={()=>setCat(c)}>{c}</button>
          ))}
        </div>

        {/* ── PRODUCTS ── */}
        {filtered.length > 0 ? (
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:32 }}>
            {filtered.map(p=><ProductCard key={p.id} product={p} onClick={()=>openProd(p)}/>)}
          </div>
        ) : (
          <div style={{ textAlign:"center",padding:"40px 0",color:"#9CA3AF" }}>
            <div style={{ fontSize:48,marginBottom:10 }}>🔍</div>
            <div style={{ fontWeight:600 }}>Produk tidak ditemukan</div>
          </div>
        )}

        {/* ── LAYANAN LAINNYA ── */}
        <div style={{ marginBottom:40 }}>
          <h2 style={{ fontWeight:800,fontSize:18,marginBottom:16,color:"#1A1A2E" }}>⚡ Layanan Lainnya</h2>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
            {OTHER_SERVICES.map(s=>(
              <div key={s.label}
                onClick={()=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent(s.msg)}`,"_blank")}
                style={{ background:"#fff",borderRadius:18,padding:"18px 16px",cursor:"pointer",
                  border:"1.5px solid #F0F0F5",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",
                  textAlign:"center",transition:"all .2s" }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.borderColor=s.color+"40"}}
                onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.borderColor="#F0F0F5"}}>
                <div style={{ width:56,height:56,borderRadius:16,background:s.color+"18",
                  border:`2px solid ${s.color}30`,display:"flex",alignItems:"center",
                  justifyContent:"center",fontSize:28,margin:"0 auto 12px" }}>{s.icon}</div>
                <div style={{ fontWeight:800,fontSize:14,color:"#1A1A2E",marginBottom:4 }}>{s.label}</div>
                <div style={{ fontSize:12,color:"#9CA3AF" }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div style={{ borderTop:"1px solid #E5E7EB",paddingTop:28,paddingBottom:40 }}>
          <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:12 }}>
            <div style={{ width:36,height:36,background:"linear-gradient(135deg,#7C3AED,#A855F7)",borderRadius:10,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#fff" }}>Y</div>
            <span style={{ fontWeight:800,fontSize:17,color:"#7C3AED" }}>yixianstore</span>
          </div>
          <p style={{ color:"#6B7280",fontSize:13,lineHeight:1.7,marginBottom:16 }}>
            Platform digital andalan untuk upgrade produktivitas dan hiburanmu tanpa bikin dompet boncos. Harga spesial, proses aman & cepat.
          </p>
          <div style={{ display:"flex",gap:10,marginBottom:28 }}>
            <a href={waContact} target="_blank" rel="noopener"
              style={{ width:40,height:40,background:"#F0FDF4",borderRadius:10,display:"flex",
                alignItems:"center",justifyContent:"center",fontSize:20,textDecoration:"none",
                border:"1px solid #BBF7D0" }}>💬</a>
          </div>
          <div style={{ marginBottom:24 }}>
            <div style={{ fontWeight:800,fontSize:15,marginBottom:12,color:"#1A1A2E" }}>Layanan</div>
            {["Pricelist","Klaim Garansi","Syarat & Ketentuan","Cara Order"].map(l=>(
              <div key={l}
                onClick={()=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`bang mau tanya soal ${l}`)}`,"_blank")}
                style={{ color:"#6B7280",fontSize:14,marginBottom:10,cursor:"pointer",transition:"color .15s" }}
                onMouseEnter={e=>e.currentTarget.style.color="#7C3AED"}
                onMouseLeave={e=>e.currentTarget.style.color="#6B7280"}>{l}</div>
            ))}
          </div>
          <div style={{ fontWeight:800,fontSize:15,marginBottom:12,color:"#1A1A2E" }}>Hubungi Kami</div>
          <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:8,color:"#6B7280",fontSize:13 }}>
            <span>📞</span> +62 851-8728-3615
          </div>
          <div style={{ display:"flex",alignItems:"center",gap:8,color:"#6B7280",fontSize:13 }}>
            <span>💬</span>
            <a href={waContact} target="_blank" rel="noopener"
              style={{ color:"#7C3AED",fontWeight:600,textDecoration:"none" }}>wa.me/6285187283615</a>
          </div>
          <div style={{ marginTop:24,paddingTop:16,borderTop:"1px solid #F0F0F5",
            textAlign:"center",color:"#D1D5DB",fontSize:12 }}>
            © 2025 Yixian Store · All rights reserved
          </div>
        </div>
      </div>

      {/* ── SCROLL TOP ── */}
      {stBtn && (
        <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}
          style={{ position:"fixed",bottom:24,right:20,width:46,height:46,
            background:"linear-gradient(135deg,#7C3AED,#A855F7)",color:"#fff",border:"none",
            borderRadius:"50%",fontSize:20,cursor:"pointer",
            boxShadow:"0 4px 16px rgba(124,58,237,0.35)",zIndex:40,
            display:"flex",alignItems:"center",justifyContent:"center" }}>↑</button>
      )}

      {/* ── LOGIN MODAL ── */}
      {loginOpen && (
        <div className="overlay" onClick={()=>setLoginOpen(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
              <div style={{ fontWeight:800,fontSize:20,color:"#7C3AED" }}>✦ Yixian Store</div>
              <button onClick={()=>setLoginOpen(false)} style={{ background:"none",border:"none",fontSize:20,cursor:"pointer",color:"#9CA3AF" }}>✕</button>
            </div>
            <div style={{ display:"flex",background:"#F5F3FF",borderRadius:14,padding:4,marginBottom:20,gap:4 }}>
              {["masuk","daftar"].map(t=>(
                <button key={t} onClick={()=>setTab(t)} style={{ flex:1,padding:"10px",border:"none",borderRadius:10,
                  cursor:"pointer",fontFamily:"inherit",fontWeight:700,fontSize:14,
                  background:tab===t?"linear-gradient(135deg,#7C3AED,#A855F7)":"transparent",
                  color:tab===t?"#fff":"#9CA3AF",transition:"all .2s" }}>
                  {t==="masuk"?"Masuk":"Daftar"}
                </button>
              ))}
            </div>
            <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
              {tab==="daftar" && <input className="inp" placeholder="Nama lengkap" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/>}
              <input className="inp" type="email" placeholder="Email" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}/>
              <input className="inp" type="password" placeholder="Password" value={form.pass} onChange={e=>setForm(p=>({...p,pass:e.target.value}))}/>
              <button onClick={()=>{
                  if (!form.email) return;
                  const name = tab==="daftar" ? form.name : form.email.split("@")[0];
                  setUser({name}); setLoginOpen(false);
                  showToast(tab==="masuk"?"Selamat datang! 👋":"Akun berhasil dibuat! 🎉");
                  setForm({name:"",email:"",pass:""});
                }}
                style={{ padding:"13px",background:"linear-gradient(135deg,#7C3AED,#A855F7)",
                  color:"#fff",border:"none",borderRadius:14,fontWeight:800,fontSize:15,
                  cursor:"pointer",fontFamily:"inherit",
                  boxShadow:"0 4px 12px rgba(124,58,237,0.3)",marginTop:4 }}>
                {tab==="masuk"?"Masuk →":"Buat Akun →"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── TOAST ── */}
      {toast && (
        <div style={{ position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",
          background:"#1A1A2E",color:"#fff",padding:"12px 24px",borderRadius:14,
          fontWeight:600,fontSize:14,zIndex:200,animation:"toastIn .3s ease",
          boxShadow:"0 8px 24px rgba(0,0,0,0.2)",whiteSpace:"nowrap" }}>{toast}</div>
      )}
    </div>
  );
}
