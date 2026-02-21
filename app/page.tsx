import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white vintage-bg">
      {/* Header */}
      <header className="border-b border-yellow-600/30 bg-black/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {/* Crown Icon */}
            <svg className="w-10 h-10 text-yellow-500 crown-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm0 3h14v2H5v-2z"/>
            </svg>
            <div>
              <h1 className="font-serif text-2xl text-yellow-500 font-bold tracking-wide">MEU REI</h1>
              <p className="text-xs text-gray-400 tracking-widest uppercase">Barbearia</p>
            </div>
          </div>
          <a 
            href="#contato" 
            className="bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 rounded font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20"
          >
            Agendar
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block border-2 border-yellow-500 px-8 py-3 mb-8">
            <span className="font-serif text-yellow-500 text-lg tracking-widest uppercase">Atendimento Exclusivo</span>
          </div>
          <h2 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">O </span>
            <span className="text-yellow-500">Rei</span>
            <span className="text-white"> Merece</span>
            <br />
            <span className="text-white">O Melhor</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Barbearia moderna com alma vintage. Atendimento privado e personalizado, 
            onde você é o único cliente. Visagismo completo para o homem de bom gosto.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#contato" 
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/30"
            >
              Solicitar Orçamento
            </a>
            <a 
              href="#servicos" 
              className="border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-8 py-3 rounded font-semibold transition-all duration-300"
            >
              Nossos Serviços
            </a>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 px-4 bg-black border-t border-b border-yellow-600/20">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-yellow-600/30 rounded bg-black">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-yellow-500 flex items-center justify-center">
                <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-yellow-500 mb-2">Atendimento Exclusivo</h3>
              <p className="text-gray-400 text-sm">Um cliente por vez. Você tem toda a atenção que merece, sem pressa.</p>
            </div>
            <div className="text-center p-6 border border-yellow-600/30 rounded bg-black">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-yellow-500 flex items-center justify-center">
                <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-yellow-500 mb-2">Visagismo</h3>
              <p className="text-gray-400 text-sm">Análise completa do seu rosto para o corte e barba perfeitos.</p>
            </div>
            <div className="text-center p-6 border border-yellow-600/30 rounded bg-black">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-yellow-500 flex items-center justify-center">
                <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-yellow-500 mb-2">Ambiente Premium</h3>
              <p className="text-gray-400 text-sm">Espaço pensado para o homem moderno que preza por qualidade.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-yellow-500 text-sm tracking-widest uppercase font-semibold">O Que Oferecemos</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3">Nossos Serviços</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 border border-yellow-600/20 hover:border-yellow-500/50 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-2xl text-white group-hover:text-yellow-500 transition-colors">Corte Masculino</h3>
                <span className="text-yellow-500 font-semibold">A partir de R$60</span>
              </div>
              <p className="text-gray-400 text-sm">Corte profissional com técnicas modernas e clássicas. Inclusive degradê e pompadour.</p>
            </div>

            <div className="p-6 border border-yellow-600/20 hover:border-yellow-500/50 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-2xl text-white group-hover:text-yellow-500 transition-colors">Barba Modelada</h3>
                <span className="text-yellow-500 font-semibold">A partir de R$50</span>
              </div>
              <p className="text-gray-400 text-sm">Barba delimitada, alinhada e tratamento específico para cada tipo de barba.</p>
            </div>

            <div className="p-6 border border-yellow-600/20 hover:border-yellow-500/50 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-2xl text-white group-hover:text-yellow-500 transition-colors">Corte + Barba</h3>
                <span className="text-yellow-500 font-semibold">A partir de R$90</span>
              </div>
              <p className="text-gray-400 text-sm">Pacote completo para quem quer look renovado. Economia e transformação completa.</p>
            </div>

            <div className="p-6 border border-yellow-600/20 hover:border-yellow-500/50 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-2xl text-white group-hover:text-yellow-500 transition-colors">Visagismo</h3>
                <span className="text-yellow-500 font-semibold">A partir de R$80</span>
              </div>
              <p className="text-gray-400 text-sm">Análise facial completa para identificar o estilo ideal. Olhos, formato de rosto e personalidade.</p>
            </div>

            <div className="p-6 border border-yellow-600/20 hover:border-yellow-500/50 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-2xl text-white group-hover:text-yellow-500 transition-colors">Tratamentos</h3>
                <span className="text-yellow-500 font-semibold">A partir de R$40</span>
              </div>
              <p className="text-gray-400 text-sm">Hidratação facial, massagem relaxante, limpeza de pele e mais.</p>
            </div>

            <div className="p-6 border border-yellow-600/20 hover:border-yellow-500/50 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-2xl text-white group-hover:text-yellow-500 transition-colors">Pacote Premium</h3>
                <span className="text-yellow-500 font-semibold">R$150</span>
              </div>
              <p className="text-gray-400 text-sm">Corte, barba, visagismo e tratamento. A experiência completa de grooming real.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-yellow-500 text-sm tracking-widest uppercase font-semibold">Nossa História</span>
              <h2 className="font-serif text-4xl font-bold mt-3 mb-6">Tradição e Modernidade</h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                Meu Rei Barbearia nasceu da paixão pelo estilo clássico e pela experiência exclusiva de grooming. 
                Acreditamos que cada homem merece ser tratado como rei.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                Com atendimento privado (um cliente por vez), garantimos atenção total, 
                sem pressa e com qualidade premium. Nosso espaço foi pensado para quem 
                busca mais que um corte de cabelo — busca uma experiência.
              </p>
              <div className="flex gap-6">
                <div>
                  <span className="text-3xl font-serif text-yellow-500 font-bold">100%</span>
                  <p className="text-gray-500 text-sm">Privativo</p>
                </div>
                <div>
                  <span className="text-3xl font-serif text-yellow-500 font-bold">Personalizado</span>
                  <p className="text-gray-500 text-sm">Atendimento</p>
                </div>
                <div>
                  <span className="text-3xl font-serif text-yellow-500 font-bold">Premium</span>
                  <p className="text-gray-500 text-sm">Qualidade</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square border-2 border-yellow-500/30 rounded-lg p-8 flex items-center justify-center bg-gray-900/50">
                <div className="text-center">
                  <svg className="w-24 h-24 mx-auto text-yellow-500/50 crown-icon mb-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm0 3h14v2H5v-2z"/>
                  </svg>
                  <p className="font-serif text-xl text-yellow-500">Espaço VIP</p>
                  <p className="text-gray-500 text-sm mt-2">Um rei, um momento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contato / Orçamento */}
      <section id="contato" className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-yellow-500 text-sm tracking-widest uppercase font-semibold">Fale Conosco</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3">Solicite seu Orçamento</h2>
            <p className="text-gray-400 mt-4">Tire suas dúvidas ou agende seu atendimento. Respondemos rapidinho!</p>
          </div>

          <form className="space-y-6 p-8 border border-yellow-600/30 rounded-lg bg-gray-900/50">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nome</label>
                <input 
                  type="text" 
                  placeholder="Seu nome"
                  className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">WhatsApp</label>
                <input 
                  type="tel" 
                  placeholder="(00) 00000-0000"
                  className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">E-mail</label>
              <input 
                type="email" 
                placeholder="seu@email.com"
                className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Serviço de Interesse</label>
              <select className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors">
                <option value="">Selecione um serviço</option>
                <option value="corte">Corte Masculino</option>
                <option value="barba">Barba Modelada</option>
                <option value="corte-barba">Corte + Barba</option>
                <option value="visagismo">Visagismo</option>
                <option value="tratamentos">Tratamentos</option>
                <option value="premium">Pacote Premium</option>
                <option value="outro">Outro / Dúvida</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Mensagem</label>
              <textarea 
                rows={4} 
                placeholder="Conte-nos mais sobre o que você procura ou tire suas dúvidas..."
                className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors resize-none"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-4 rounded transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/30"
            >
              Enviar Mensagem
            </button>
          </form>

          {/* Informações de contato diretas */}
          <div className="mt-10 text-center">
            <p className="text-gray-400 mb-4">Ou entre em contato diretamente:</p>
            <div className="flex justify-center gap-6">
              <a href="#" className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>(00) 00000-0000</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>Endereço</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-yellow-600/20">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <svg className="w-6 h-6 text-yellow-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm0 3h14v2H5v-2z"/>
            </svg>
            <span className="font-serif text-yellow-500 text-lg">MEU REI</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 Meu Rei Barbearia. Todos os direitos reservados.</p>
          <p className="text-gray-600 text-xs mt-2">Feito para quem merece o melhor</p>
        </div>
      </footer>
    </main>
  )
}
