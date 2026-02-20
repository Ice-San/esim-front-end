export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <header className="container mx-auto px-4 lg:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-(--blue) p-1.5 rounded-lg text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>
          </div>
          <span className="font-bold text-lg tracking-tight">GLOBAL ESIM</span>
        </div>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-bold tracking-widest uppercase text-gray-400">
          <a href="#" className="hover:text-foreground transition-colors">Recursos</a>
          <a href="#" className="hover:text-foreground transition-colors">Como Funciona</a>
          <a href="#" className="hover:text-foreground transition-colors">Planos</a>
          <a href="#" className="hover:text-foreground transition-colors">Suporte</a>
        </nav>

        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <button className="flex items-center gap-1.5 text-xs font-bold text-(--blue) uppercase tracking-widest hover:opacity-80 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>
            PT
          </button>
          <a href="#" className="text-xs font-bold text-(--blue) uppercase tracking-widest hover:opacity-80 transition-opacity">
            Entrar
          </a>
          <a href="#" className="bg-(--blue) text-white px-5 py-2.5 rounded-full text-xs font-bold tracking-widest flex items-center gap-2 hover:bg-blue-700 transition-colors">
            Começar
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </a>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 mt-12 md:mt-20">
        <section className="text-center max-w-3xl mx-auto flex flex-col items-center w-full">
          <div className="inline-flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 rounded-full py-1 px-1 pr-4 mb-8">
            <span className="bg-(--blue) text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Atualização
            </span>
            <span className="text-[10px] font-bold tracking-widest text-gray-300 uppercase flex items-center gap-2">
              Agora Suportando 5G Em Vários Países
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Conectividade Global
            <br className="max-md:hidden" />
            <span className="text-(--blue)"> Instantânea.</span>
          </h1>

          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-14 leading-relaxed">
            Experimente a plataforma eSIM mais avançada do mundo. Sem cartões
            físicos, sem taxas de roaming, apenas liberdade digital pura onde quer
            que você esteja.
          </p>

          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl md:rounded-full p-2 w-full max-w-4xl flex flex-col md:flex-row items-center gap-2 shadow-2xl">
            {/* Country Selector */}
            <div className="flex-1 flex items-center gap-4 px-4 lg:px-6 py-3 lg:py-4 w-full md:border-r border-zinc-800 cursor-pointer hover:bg-zinc-800/50 rounded-2xl md:rounded-l-full transition-colors">
              <div className="p-2.5 bg-blue-500/10 text-(--blue) rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12A10 10 0 1 1 12 2A10 10 0 0 1 22 12zM12 2v20M2 12h20" /></svg>
              </div>
              <div className="flex-1 text-left">
                <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-1">Destination</div>
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>COUNTRY</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="m6 9 6 6 6-6" /></svg>
                </div>
              </div>
            </div>

            {/* Duration Selector */}
            <div className="flex-1 flex items-center gap-4 px-4 lg:px-6 py-3 lg:py-4 w-full md:border-r border-zinc-800 cursor-pointer hover:bg-zinc-800/50 rounded-2xl md:rounded-none transition-colors">
              <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              </div>
              <div className="flex-1 text-left">
                <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-1">Duration</div>
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>3 DIAS</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="m6 9 6 6 6-6" /></svg>
                </div>
              </div>
            </div>

            {/* Capacity Selector */}
            <div className="flex-1 flex items-center gap-4 px-4 lg:px-6 py-3 lg:py-4 w-full cursor-pointer hover:bg-zinc-800/50 rounded-2xl md:rounded-r-full transition-colors">
              <div className="p-2.5 bg-blue-500/10 text-(--blue) rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
              </div>
              <div className="flex-1 text-left">
                <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-1">Capacity</div>
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>1 GB</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="m6 9 6 6 6-6" /></svg>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="w-full md:w-auto p-1.5 md:pl-0 mt-2 md:mt-0">
              <button className="w-full md:w-auto bg-(--blue) text-white px-6 lg:px-8 py-4 md:py-5 rounded-xl md:rounded-full font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 whitespace-nowrap">
                Encontrar Planos
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 lg:gap-14 w-full max-w-5xl justify-items-center md:items-start">
            <div className="flex items-center md:items-start lg:items-center justify-center md:justify-start gap-3 w-full max-w-[180px]">
              <div className="p-3 bg-blue-900/40 text-blue-400 rounded-xl shadow-inner shadow-blue-500/10 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-sm">Global</h3>
                <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mt-0.5">Cobertura</p>
              </div>
            </div>

            <div className="flex items-center md:items-start lg:items-center justify-center md:justify-start gap-3 w-full max-w-[180px]">
              <div className="p-3 bg-indigo-900/40 text-indigo-400 rounded-xl shadow-inner shadow-indigo-500/10 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2v20M2 12h20M12 2A15.3 15.3 0 0 1 22 12 15.3 15.3 0 0 1 12 22 15.3 15.3 0 0 1 2 12 15.3 15.3 0 0 1 12 2z" /></svg>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-sm">Mundial</h3>
                <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mt-0.5">Destinos</p>
              </div>
            </div>

            <div className="flex items-center md:items-start lg:items-center justify-center md:justify-start gap-3 w-full max-w-[180px]">
              <div className="p-3 bg-amber-900/40 text-amber-500 rounded-xl shadow-inner shadow-amber-500/10 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-sm">Confiável</h3>
                <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mt-0.5">Serviço</p>
              </div>
            </div>

            <div className="flex items-center md:items-start lg:items-center justify-center md:justify-start gap-3 w-full max-w-[180px]">
              <div className="p-3 bg-emerald-900/40 text-emerald-500 rounded-xl shadow-inner shadow-emerald-500/10 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-sm leading-tight">Instantâneo</h3>
                <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mt-0.5 leading-tight">Tempo De<br />Configuração</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-zinc-800/60 pb-12 w-full">
        <div className="container mx-auto px-4 pt-12">
          <h2 className="text-[10px] font-bold tracking-[0.2em] text-center text-gray-500 uppercase mb-10">
            Alimentado Pelas Principais Redes Do Mundo
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-xl font-serif italic text-white/90">Vivo</span>
            <span className="text-xl font-serif italic text-white/90">Claro</span>
            <span className="text-xl font-bold italic tracking-tighter text-white/90">TIM</span>
            <span className="text-xl font-bold tracking-wide text-white/90">MEO</span>
            <span className="text-xl font-bold text-white/90">NOS</span>
            <span className="text-xl font-bold text-white/90">Vodafone PT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}