
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  ShoppingCart, 
  Search, 
  ShieldCheck, 
  Zap, 
  Menu, 
  X, 
  Star, 
  Sparkles, 
  Anchor, 
  Send, 
  Bot, 
  CheckCircle, 
  ArrowUpRight, 
  PlusCircle, 
  HelpCircle, 
  ArrowRight, 
  Mail, 
  Gamepad2, 
  Copy, 
  Clock, 
  UserPlus 
} from 'lucide-react';
import { BloxAccount, AccountCategory } from './types';
import { getAccountValuation, getBotResponse } from './services/geminiService';

const DISCORD_LINK = "https://discord.gg/BkxQYM8Cx";
const ADMIN_EMAIL = "moisescott12@gmail.com";
const ADMIN_DISCORD_HANDLE = "moisespixelbr";
const PIX_KEY_OFFICIAL = "+55 98985697726";

type View = 'home' | 'marketplace' | 'sell' | 'how-it-works';
type CheckoutState = 'idle' | 'pix' | 'processing' | 'success';

const DiscordIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1971.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
  </svg>
);

const MarketTicker = () => {
  const trending = [
    { name: "Pix Ativo", status: "Chave Oficial", color: "text-emerald-500" },
    { name: "Entrega Manual", status: ADMIN_DISCORD_HANDLE, color: "text-red-500" },
    { name: "Blox Fruits", status: "Meta", color: "text-orange-500" },
    { name: "PS99", status: "Huges", color: "text-blue-500" },
    { name: "MM2", status: "Godly", color: "text-red-600" },
  ];

  return (
    <div className="bg-black border-b border-red-900/30 overflow-hidden py-2 select-none">
      <div className="flex animate-infinite-scroll gap-12 items-center whitespace-nowrap">
        {[...trending, ...trending].map((f, i) => (
          <div key={i} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
            <span className="text-slate-500">{f.name}:</span>
            <span className={f.color}>{f.status}</span>
            <ArrowUpRight size={12} className={f.color} />
          </div>
        ))}
      </div>
    </div>
  );
};

const Navbar = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks: { id: View, label: string, icon: React.ReactNode }[] = [
    { id: 'home', label: 'Início', icon: <Star size={16} /> },
    { id: 'marketplace', label: 'Marketplace', icon: <ShoppingCart size={16} /> },
    { id: 'sell', label: 'Vender', icon: <PlusCircle size={16} /> },
    { id: 'how-it-works', label: 'Ajuda', icon: <HelpCircle size={16} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-red-900/30 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
        <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)]">
          <Zap size={22} className="text-white" fill="white" />
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-2xl font-gaming font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            BloxShopStore
          </span>
          <span className="text-[8px] text-slate-500 font-bold tracking-[0.3em] uppercase ml-0.5 tracking-widest">Manual Discord Delivery</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-1">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => setView(link.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              currentView === link.id 
                ? 'bg-red-600/10 text-red-500 border border-red-500/20' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {link.icon}
            {link.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all">
          <DiscordIcon size={18} /> Discord
        </a>
        <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-300 hover:text-white lg:hidden">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black border-b border-red-900/30 p-6 flex flex-col gap-4 lg:hidden animate-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => { setView(link.id); setMobileMenuOpen(false); }}
              className={`flex items-center gap-3 p-4 rounded-2xl text-lg font-bold ${
                currentView === link.id ? 'bg-red-600 text-white' : 'text-slate-400'
              }`}
            >
              {link.icon}
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

const AccountModal = ({ account, onClose }: { account: BloxAccount, onClose: () => void }) => {
  const [checkoutStatus, setCheckoutStatus] = useState<CheckoutState>('idle');
  const [discordNick, setDiscordNick] = useState('');
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [timeLeft, setTimeLeft] = useState(840); // 14 mins

  useEffect(() => {
    let timer: any;
    if (checkoutStatus === 'pix' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [checkoutStatus, timeLeft]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rs = s % 60;
    return `${m}:${rs.toString().padStart(2, '0')}`;
  };

  const handleStartPix = () => {
    if (!discordNick.trim()) return alert("Informe seu Discord.");
    setCheckoutStatus('pix');
  };

  const confirmPayment = () => {
    setCheckoutStatus('processing');
    setTimeout(() => setCheckoutStatus('success'), 2500);
  };

  const copyKey = () => {
    navigator.clipboard.writeText(PIX_KEY_OFFICIAL);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const copyHandle = () => {
    navigator.clipboard.writeText(ADMIN_DISCORD_HANDLE);
    setCopiedHandle(true);
    setTimeout(() => setCopiedHandle(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-4xl bg-black border border-red-900/30 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] animate-in zoom-in-95 duration-300">
        
        {checkoutStatus === 'idle' ? (
          <>
            <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-black/40 rounded-full hover:bg-red-600 transition-colors"><X size={24} /></button>
            <div className="md:w-1/2 h-64 md:h-auto overflow-hidden relative">
              <img src={account.image} className="w-full h-full object-cover" alt={account.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent"></div>
            </div>
            <div className="md:w-1/2 p-10 md:p-14 overflow-y-auto">
              <h2 className="text-3xl font-gaming font-bold text-white mb-6 uppercase">{account.title}</h2>
              <div className="space-y-8 mb-10">
                <div className="p-6 bg-slate-900/30 border border-red-900/10 rounded-2xl">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Seu Discord</label>
                  <div className="flex items-center gap-3 bg-black border border-slate-800 rounded-xl px-4 py-3 focus-within:border-red-500 transition-all">
                    <DiscordIcon size={18} className="text-slate-500" />
                    <input 
                      type="text" 
                      placeholder="Ex: moises#0000" 
                      className="bg-transparent text-white text-sm w-full outline-none" 
                      value={discordNick} 
                      onChange={(e) => setDiscordNick(e.target.value)} 
                    />
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Itens</h4>
                  <div className="flex flex-wrap gap-2">
                    {account.items.map(i => <span key={i} className="bg-slate-900/50 text-slate-300 px-3 py-1.5 rounded-lg border border-red-900/10 text-[10px] font-bold">{i}</span>)}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-8 border-t border-red-900/20">
                <div className="flex flex-col">
                  <span className="text-slate-500 text-[10px] uppercase">Preço</span>
                  <span className="text-4xl font-bold text-white">R$ {account.price}</span>
                </div>
                <button onClick={handleStartPix} className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl">
                  <ShoppingCart size={20} /> Pagar Pix
                </button>
              </div>
            </div>
          </>
        ) : checkoutStatus === 'pix' ? (
          <div className="w-full p-12 md:p-24 text-center">
            <div className="flex items-center justify-center gap-3 mb-10 bg-emerald-500/10 border border-emerald-500/20 px-6 py-2 rounded-full mx-auto w-fit">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest">Aguardando Pagamento</span>
            </div>
            <div className="max-w-md mx-auto space-y-10">
              <div className="flex flex-col items-center gap-2">
                <span className="text-slate-500 text-[11px] font-bold uppercase tracking-widest">Tempo Limite:</span>
                <div className="text-white font-gaming text-4xl flex items-center gap-3">
                  <Clock size={32} className="text-red-500" /> {formatTime(timeLeft)}
                </div>
              </div>
              <div className="space-y-4 text-left">
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest ml-1">Chave Pix (Celular)</span>
                <div className="bg-slate-900/40 border border-red-900/20 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                  <div className="text-red-500 font-bold text-xl font-gaming">{PIX_KEY_OFFICIAL}</div>
                  <button onClick={copyKey} className="w-full sm:w-auto bg-red-600 px-6 py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2">
                    {copiedKey ? <CheckCircle size={18} /> : <Copy size={18} />}
                    {copiedKey ? "Copiada" : "Copiar"}
                  </button>
                </div>
              </div>
              <div className="bg-red-900/10 border border-red-900/20 p-6 rounded-2xl text-left text-xs text-slate-400 space-y-2 leading-relaxed">
                <p>• Transfira o valor exato de <strong>R$ {account.price}</strong>.</p>
                <p>• Após o envio, o contato do admin será liberado abaixo.</p>
              </div>
              <div className="flex gap-4 pt-4">
                <button onClick={() => setCheckoutStatus('idle')} className="flex-1 text-slate-500 font-bold uppercase tracking-widest text-xs">Voltar</button>
                <button onClick={confirmPayment} className="flex-2 bg-emerald-600 hover:bg-emerald-500 text-white py-4 px-8 rounded-2xl font-bold uppercase tracking-widest text-sm shadow-xl shadow-emerald-900/20">
                  Já realizei o Pix
                </button>
              </div>
            </div>
          </div>
        ) : checkoutStatus === 'processing' ? (
          <div className="w-full flex flex-col items-center justify-center p-24 text-center">
            <div className="w-20 h-20 border-4 border-red-500/20 border-t-red-500 rounded-full animate-spin mb-10"></div>
            <h3 className="text-2xl font-gaming font-bold text-white mb-4 uppercase">Validando...</h3>
            <p className="text-slate-400">Consultando o recebimento do seu Pix no sistema.</p>
          </div>
        ) : (
          <div className="w-full p-16 md:p-24 text-center animate-in zoom-in-95 duration-500">
             <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10 border border-emerald-500/20"><CheckCircle size={40} /></div>
             <h2 className="text-5xl font-gaming font-bold text-white mb-6 uppercase tracking-tighter">Confirmado!</h2>
             <p className="text-slate-400 mb-10 text-lg max-w-md mx-auto">Pagamento recebido. Agora adicione o Admin para receber sua conta.</p>
             <div className="bg-slate-950 border border-emerald-500/20 p-10 rounded-[2.5rem] mb-12 text-center inline-block w-full max-w-md shadow-2xl relative">
                <h4 className="text-white font-bold text-xl mb-8 flex items-center justify-center gap-2 uppercase tracking-tight">
                  <UserPlus size={24} className="text-[#5865F2]" /> Liberado
                </h4>
                <div className="space-y-6 text-left">
                   <div className="flex gap-4">
                      <div className="w-8 h-8 bg-[#5865F2] text-white rounded-xl flex items-center justify-center font-bold flex-shrink-0">1</div>
                      <div className="text-slate-400 text-sm">
                        Adicione no Discord: <br />
                        <div className="mt-3 flex items-center justify-between bg-black/50 border border-[#5865F2]/20 rounded-xl px-4 py-2">
                           <span className="text-[#5865F2] font-bold font-gaming text-lg tracking-wide">{ADMIN_DISCORD_HANDLE}</span>
                           <button onClick={copyHandle} className="text-slate-500 hover:text-white transition-colors">
                             {copiedHandle ? <CheckCircle size={18} className="text-emerald-500" /> : <Copy size={18} />}
                           </button>
                        </div>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-8 h-8 bg-[#5865F2] text-white rounded-xl flex items-center justify-center font-bold flex-shrink-0">2</div>
                      <p className="text-slate-400 text-sm leading-relaxed">Mande uma mensagem com seu nick: <span className="text-white font-bold">{discordNick}</span></p>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-8 h-8 bg-[#5865F2] text-white rounded-xl flex items-center justify-center font-bold flex-shrink-0">3</div>
                      <p className="text-slate-400 text-sm">Aguarde o Admin moisespixelbr aceitar para entregar seus dados.</p>
                   </div>
                </div>
                <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="mt-10 bg-[#5865F2] hover:bg-[#4752C4] text-white w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 uppercase tracking-widest text-xs">
                  <DiscordIcon size={20} /> Ir para o Servidor
                </a>
             </div>
             <button onClick={onClose} className="text-slate-600 hover:text-white font-bold text-[10px] uppercase tracking-widest border-b border-transparent hover:border-white pb-1">Concluir Processo</button>
          </div>
        )}
      </div>
    </div>
  );
};

const HomeView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
    <section className="relative pt-24 pb-32 px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-red-600/10 blur-[120px] rounded-full -z-10"></div>
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-full text-red-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-10 animate-pulse">
          <Sparkles size={14} /> Pix Verificado & Entrega Manual
        </div>
        <h1 className="text-5xl md:text-8xl font-gaming font-bold text-white mb-8 leading-tight tracking-tighter uppercase">
          BloxShop <br />
          <span className="bg-gradient-to-r from-red-600 via-red-500 to-orange-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">Marketplace</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed">
          Mercado exclusivo de contas Roblox. Pagamento direto via Pix e liberação de entrega manual com o admin <strong>{ADMIN_DISCORD_HANDLE}</strong> pós-pagamento.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <button onClick={() => setView('marketplace')} className="w-full sm:w-auto bg-red-600 hover:bg-red-500 text-white px-12 py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-4 group uppercase tracking-widest">
            <ShoppingCart size={24} /> Ver Marketplace
          </button>
          <button onClick={() => setView('sell')} className="w-full sm:w-auto bg-slate-900 border border-slate-800 text-white px-12 py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-4 uppercase tracking-widest">
            <PlusCircle size={24} /> Vender Conta
          </button>
        </div>
      </div>
    </section>
  </div>
);

const MarketplaceView = ({ setView }: { setView: (v: View) => void }) => {
  const [activeGame, setActiveGame] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<BloxAccount | null>(null);

  const games = ['Todos', 'Blox Fruits', 'Roube um brainrot', 'Pet Sim 99', 'MM2'];
  const mockAccounts: BloxAccount[] = useMemo(() => [
    { id: '1', title: 'Godly Kitsune + CDK', game: 'Blox Fruits', level: 2550, price: 150, items: ['CDK', 'Soul Guitar', 'Sanguine Art'], description: '', image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=800&auto=format&fit=crop' },
    { id: '2', title: 'CONTA SIGMA - Ohio Aura', game: 'Roube um brainrot', level: 'Max', price: 75, items: ['Skibidi Pass', 'Ohio Pass', 'Sigma Skin'], description: '', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop' },
    { id: '3', title: 'Huge Team PS99', game: 'Pet Sim 99', level: 'Rank 20', price: 220, items: ['Huge Dragon', 'Gems (50M)'], description: '', image: 'https://images.unsplash.com/photo-1516655855035-d5215bc55151?q=80&w=800&auto=format&fit=crop' },
    { id: '4', title: 'Godly MM2 Scythe', game: 'Murder Mystery 2', level: 100, price: 65, items: ['Shark', 'BattleAxe', 'Icebeam'], description: '', image: 'https://images.unsplash.com/photo-1493238792040-e7141f15dd51?q=80&w=800&auto=format&fit=crop' }
  ], []);

  const filtered = mockAccounts.filter(acc => (activeGame === 'Todos' || acc.game === activeGame) && acc.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in">
      <div className="mb-20 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
          {games.map(g => (
            <button key={g} onClick={() => setActiveGame(g)} className={`px-6 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${activeGame === g ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-400 border border-red-900/10'}`}>
              {g}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-[400px]">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          <input type="text" placeholder="Buscar..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-black border border-red-900/30 rounded-2xl py-4 pl-16 pr-8 text-sm text-slate-300 focus:outline-none focus:border-red-500" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {filtered.map(acc => (
          <div key={acc.id} onClick={() => setSelectedAccount(acc)} className="bg-black border border-red-900/20 rounded-[2.5rem] overflow-hidden group hover:border-red-500/50 transition-all cursor-pointer transform hover:-translate-y-2">
            <div className="h-64 relative overflow-hidden">
              <img src={acc.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={acc.title} />
              <div className="absolute top-4 right-4 bg-black/80 px-4 py-1.5 rounded-lg text-[9px] font-bold uppercase border border-red-500/20">{acc.game}</div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent"></div>
            </div>
            <div className="p-10">
              <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight leading-snug">{acc.title}</h3>
              <div className="flex items-center justify-between pt-6 border-t border-red-900/10">
                <span className="text-3xl font-bold text-white">R$ {acc.price}</span>
                <div className="w-12 h-12 bg-red-600/10 text-red-500 rounded-xl flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all"><ArrowRight size={24} /></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {selectedAccount && <AccountModal account={selectedAccount} onClose={() => setSelectedAccount(null)} />}
    </div>
  );
};

const SellView = () => {
  const [stats, setStats] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleValuation = async () => {
    if (!stats.trim()) return;
    setIsAnalyzing(true);
    try {
      const data = await getAccountValuation(stats);
      setResult(data);
    } catch (e) { console.error(e); }
    finally { setIsAnalyzing(false); }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row gap-20">
      <div className="flex-1">
        <h2 className="text-6xl font-gaming font-bold text-white mb-8 uppercase tracking-tighter">Venda com<br />Segurança Pix</h2>
        <p className="text-slate-500 mb-10 leading-relaxed">Nossa IA Sigma avalia seu inventário. Após vender, o pedido de amizade do Admin é liberado para o comprador garantir os dados manualmente.</p>
        <div className="space-y-6">
          <div className="flex gap-4 items-center bg-slate-900/20 p-6 rounded-3xl border border-red-900/10"><Zap className="text-emerald-500" /> <span className="text-sm font-bold uppercase tracking-widest text-white">Pix Oferecido Oficial</span></div>
          <div className="flex gap-4 items-center bg-slate-900/20 p-6 rounded-3xl border border-red-900/10"><UserPlus className="text-[#5865F2]" /> <span className="text-sm font-bold uppercase tracking-widest text-white">Entrega Manual Pós-Pix</span></div>
        </div>
      </div>
      <div className="flex-1 bg-black border border-red-900/30 rounded-[3rem] p-10 md:p-14 shadow-2xl">
        {!result ? (
          <div className="space-y-10">
            <textarea 
              value={stats} 
              onChange={(e) => setStats(e.target.value)} 
              placeholder="Ex: Conta Blox Fruits Level 2550, Kitsune Perm, CDK, Soul Guitar..." 
              className="w-full bg-slate-950 border border-red-900/20 rounded-[1.5rem] p-8 text-slate-300 focus:outline-none focus:border-red-500 min-h-[300px] resize-none" 
            />
            <button onClick={handleValuation} disabled={isAnalyzing || !stats} className="w-full bg-red-600 py-6 rounded-2xl font-bold text-xl uppercase tracking-widest flex items-center justify-center gap-4">
              {isAnalyzing ? <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div> : "Avaliar Agora"}
            </button>
          </div>
        ) : (
          <div className="text-center space-y-8 animate-in zoom-in-95">
            <div className="p-10 bg-red-600/10 border border-red-500/20 rounded-[2.5rem]">
              <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest block mb-4">Valor Sugerido</span>
              <div className="text-6xl font-gaming font-bold text-white mb-4">R$ {result.estimatedPrice}</div>
              <p className="text-slate-400 text-sm italic">{result.reasoning}</p>
            </div>
            <button onClick={() => setResult(null)} className="text-slate-500 font-bold uppercase tracking-widest text-xs">Nova Avaliação</button>
          </div>
        )}
      </div>
    </div>
  );
};

const SupportBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([{ role: 'model', text: `Oi! O Pix oficial é ${PIX_KEY_OFFICIAL}. A entrega é feita manualmente pelo admin moisespixelbr no Discord APÓS o pagamento ser confirmado. Dúvidas?` }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setLoading(true);
    try {
      const res = await getBotResponse(msg, messages);
      setMessages(prev => [...prev, { role: 'model', text: res }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: "Erro. Tente de novo!" }]);
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[500]">
      {isOpen ? (
        <div className="w-[380px] sm:w-[500px] h-[650px] bg-black border border-red-900/40 rounded-[3rem] shadow-[0_30px_90px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden animate-in slide-in-from-bottom-12 duration-500">
          <div className="bg-red-600 p-10 flex items-center justify-between shadow-2xl">
            <div className="flex items-center gap-5">
              <div className="bg-white rounded-2xl p-1 w-14 h-14 flex items-center justify-center"><Bot size={32} className="text-red-600" /></div>
              <div><h4 className="text-white font-bold text-xl uppercase tracking-tighter">SigmaBot</h4><div className="flex items-center gap-2"><div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div><span className="text-red-100 text-[10px] font-bold uppercase tracking-widest">Ativo</span></div></div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white"><X size={32} /></button>
          </div>
          <div ref={scrollRef} className="flex-1 p-10 overflow-y-auto space-y-8 no-scrollbar bg-black">
            {messages.map((m, i) => <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] p-6 rounded-[2rem] text-sm leading-relaxed border ${m.role === 'user' ? 'bg-red-600 text-white border-red-500' : 'bg-slate-900 text-slate-300 border-red-900/10'}`}>{m.text}</div></div>)}
            {loading && <div className="text-red-500 font-bold text-[10px] uppercase animate-pulse">Digitando...</div>}
          </div>
          <div className="p-8 bg-black border-t border-red-900/20 flex gap-4">
            <input type="text" placeholder="Fale com a IA..." className="flex-1 bg-slate-950 border border-red-900/30 rounded-xl px-6 py-4 text-sm text-white focus:outline-none focus:border-red-500" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} />
            <button onClick={handleSend} className="bg-red-600 p-4 rounded-xl text-white"><Send size={24} /></button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="w-24 h-24 bg-red-600 text-white rounded-[2.5rem] shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 group overflow-hidden border-2 border-red-400/20">
          <Bot size={40} className="group-hover:rotate-12 transition-transform duration-500" />
        </button>
      )}
    </div>
  );
};

const App = () => {
  const [view, setView] = useState<View>('home');
  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-red-600/30">
      <MarketTicker />
      <Navbar currentView={view} setView={setView} />
      <main className="flex-1">
        {view === 'home' && <HomeView setView={setView} />}
        {view === 'marketplace' && <MarketplaceView setView={setView} />}
        {view === 'sell' && <SellView />}
        {view === 'how-it-works' && (
          <div className="max-w-4xl mx-auto px-6 py-32 text-center">
            <h2 className="text-5xl font-gaming font-bold text-white mb-16 uppercase">Como Funciona</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="p-10 bg-slate-900/30 border border-red-900/10 rounded-[3rem] text-left">
                <Zap size={40} className="text-emerald-500 mb-6" />
                <h4 className="text-xl font-bold text-white mb-4 uppercase">1. Pix Oficial</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Você gera o Pix para a chave oficial. O sistema Sigma valida o pagamento em segundos via Banco Central.</p>
              </div>
              <div className="p-10 bg-slate-900/30 border border-red-900/10 rounded-[3rem] text-left">
                <UserPlus size={40} className="text-[#5865F2] mb-6" />
                <h4 className="text-xl font-bold text-white mb-4 uppercase">2. Entrega Manual</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Pós-Pix, o contato do admin moisespixelbr é liberado. Mande o convite e receba sua conta de forma segura e pessoal.</p>
              </div>
            </div>
          </div>
        )}
      </main>
      <SupportBot />
      <footer className="bg-black border-t border-red-900/30 py-24 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-2xl"><Zap size={28} className="text-white" fill="white" /></div>
            <span className="text-4xl font-gaming font-bold text-white uppercase tracking-tighter">BloxShopStore</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16 text-left mb-20 max-w-5xl mx-auto">
             <div><h4 className="text-red-500 font-bold text-[10px] uppercase tracking-widest mb-6">Market</h4><ul className="space-y-4 text-slate-500 text-sm"><li><button onClick={() => setView('marketplace')} className="hover:text-red-500 transition-colors">Marketplace</button></li><li><button onClick={() => setView('sell')} className="hover:text-red-500 transition-colors">Vender</button></li></ul></div>
             <div><h4 className="text-red-500 font-bold text-[10px] uppercase tracking-widest mb-6">Pix Support</h4><ul className="space-y-4 text-slate-500 text-sm"><li><a href={`mailto:${ADMIN_EMAIL}`} className="hover:text-red-500 transition-colors">Admin Email</a></li><li><span className="text-white font-bold">{ADMIN_DISCORD_HANDLE}</span></li></ul></div>
             <div><h4 className="text-red-500 font-bold text-[10px] uppercase tracking-widest mb-6">Políticas</h4><ul className="space-y-4 text-slate-500 text-sm"><li><a href="#" className="hover:text-red-500 transition-colors">Termos</a></li><li><a href="#" className="hover:text-red-500 transition-colors">Privacidade</a></li></ul></div>
             <div><h4 className="text-red-500 font-bold text-[10px] uppercase tracking-widest mb-6">Status</h4><ul className="space-y-4 text-slate-500 text-sm"><li className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> Pix Online</li></ul></div>
          </div>
          <p className="text-slate-700 text-[10px] uppercase tracking-[0.4em]">© 2024 BloxShopStore • Chave: {PIX_KEY_OFFICIAL}</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
