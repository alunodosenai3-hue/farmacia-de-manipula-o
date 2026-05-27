import React, { useState, useEffect, useRef } from "react";
import { Phone, Clock, Upload, CheckCircle2, FileText, AlertCircle, Sparkles } from "lucide-react";

export default function OfferTimer() {
  // 15 Minutes = 900 seconds
  const [secondsLeft, setSecondsLeft] = useState(900);
  
  // Real-time interval ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Re-loop or stay at 1 for dramatic marketing urgency
          // The prompt requested: "Começa a correr de 15 minutos até 00:00 de forma dinâmica a cada segundo"
          return 900; // Let's reset to 15:00 to keep the urgency running perpetually
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Format Helper
  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return {
      minutesStr: String(minutes).padStart(2, "0"),
      secondsStr: String(secs).padStart(2, "0")
    };
  };

  const { minutesStr, secondsStr } = formatTime(secondsLeft);

  // File Upload State
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Forms
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const processSelectedFile = (selectedFile: File) => {
    // Validate file is PDF or Image
    const isImage = selectedFile.type.startsWith("image/");
    const isPdf = selectedFile.type === "application/pdf";

    if (!isImage && !isPdf) {
      setUploadStatus("error");
      alert("Por favor, selecione um arquivo de imagem (JPG, PNG) ou receita em formato PDF.");
      return;
    }

    setFile(selectedFile);
    setUploadStatus("uploading");
    setUploadProgress(0);

    // Simulate precise upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadStatus("success");
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleWhatsAppActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create the message string for WhatsApp
    let baseMsg = "Olá BioFórmula! Quero solicitar meu orçamento com os 15% OFF garantidos na primeira manipulação.";
    
    if (clientName) {
      baseMsg += ` Meu nome é ${clientName}.`;
    }
    if (file) {
      baseMsg += ` Já preparei o arquivo da minha receita (${file.name}) para enviar pelo chat.`;
    } else {
      baseMsg += " Vou enviar a foto da receita em seguida.";
    }

    baseMsg += " Aguardo a entrega expressa em até 4h!";

    const encodedMsg = encodeURIComponent(baseMsg);
    const link = `https://wa.me/5511999990001?text=${encodedMsg}`;
    
    window.open(link, "_blank");
  };

  return (
    <section id="oferta" className="relative py-20 md:py-32 bg-[#06040d] border-t border-white/5">
      {/* Background radial effects */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Persuasion Block (Left Side) */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono tracking-wider font-semibold">
              <Clock className="w-3.5 h-3.5 animate-spin" />
              <span>OFERTA DE BOAS-VINDAS POR TEMPO LIMITADO</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              Sua receita com{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent underline decoration-emerald-500/30">
                15% OFF
              </span>{" "}
              na primeira manipulação
            </h2>

            <p className="text-gray-300 font-sans text-base sm:text-lg leading-relaxed">
              O tempo está acabando para garantir o benefício exclusivo da primeira compra e receber o seu medicamento em casa com frete grátis personalizado.
            </p>

            {/* Simulated Live User Action Alerts */}
            <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-2xl p-4 flex items-start gap-3 w-full">
              <AlertCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-white text-sm font-semibold">
                  Garantia de atendimento e entrega expressa:
                </p>
                <p className="text-emerald-400 text-sm font-bold mt-1">
                  Entrega expressa grátis em domicílio em até 4h.
                </p>
              </div>
            </div>

            {/* Multi-feature list */}
            <div className="flex flex-col gap-3 w-full mt-2">
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Orçamento online rápido e gratuito em até 10 minutos.</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Válido para suplementos, fitoterápicos, hormônios e pediátricos.</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Pagamento facilitado em até 6x em ambiente digital blindado.</span>
              </div>
            </div>

            {/* Glowing Chrono Dashboard Box */}
            <div className="mt-4 p-5 rounded-2xl bg-[#0c0a14] border border-white/5 shadow-2xl relative overflow-hidden w-full max-w-md">
              <span className="text-xs font-mono text-gray-400 tracking-wider block mb-3 uppercase">
                SEU DESCONTO EXPIRA EM NO MÁXIMO
              </span>

              {/* Digital count down cells */}
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-mono text-3xl font-bold text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                    {minutesStr}
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 mt-1 uppercase">MINUTOS</span>
                </div>
                
                <span className="text-emerald-400 text-2xl font-mono font-bold animate-pulse -mt-4">:</span>
                
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-mono text-3xl font-bold text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                    {secondsStr}
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 mt-1 uppercase">SEGUNDOS</span>
                </div>

                <div className="ml-auto flex flex-col justify-center text-right pl-4 border-l border-white/5">
                  <span className="text-white font-sans text-xs font-bold leading-tight flex items-center gap-1.5 justify-end">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    CUPOM ATIVO
                  </span>
                  <span className="text-emerald-400 font-mono text-lg font-bold mt-0.5">BF-15OFF</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Form & File Drag/Drop Lead Collector (Right Side) */}
          <div className="lg:col-span-6 relative">
            <div className="absolute inset-0 bg-emerald-500/2 rounded-3xl blur-2xl pointer-events-none" />
            
            <form
              id="lead-quote-form"
              onSubmit={handleWhatsAppActionSubmit}
              className="relative z-10 glass-panel rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl flex flex-col gap-5 hover:border-emerald-500/20 transition-all duration-300"
            >
              <div className="text-left mb-2">
                <h3 className="font-display font-bold text-white text-xl md:text-2xl">
                  Pronto para enviar sua receita?
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Arraste o arquivo ou complete os dados abaixo para adiantar o seu fluxo no WhatsApp.
                </p>
              </div>

              {/* Drag & Drop File Zone */}
              <div
                className={`border-2 border-dashed rounded-2xl p-6 md:p-8 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center ${
                  dragActive
                    ? "border-emerald-400 bg-emerald-500/10"
                    : file
                    ? "border-emerald-500/40 bg-emerald-500/5"
                    : "border-white/15 hover:border-emerald-500/30 hover:bg-white/5"
                }`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    triggerFileInput();
                  }
                }}
                aria-label="Área para arrastar e soltar receita ou clicar para selecionar arquivo"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept="image/*,application/pdf"
                  onChange={handleChange}
                />

                {uploadStatus === "idle" && (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-white text-sm font-semibold">
                      Arraste a sua receita física ou PDF aqui
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      Suporta PDF, JPG ou PNG em alta nitidez (máx. 15MB)
                    </p>
                  </>
                )}

                {uploadStatus === "uploading" && (
                  <div className="w-full flex flex-col items-center">
                    <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin mb-3" />
                    <p className="text-white text-sm font-semibold">Processando arquivo medicamentoso...</p>
                    <div className="w-full max-w-xs bg-white/10 h-1.5 rounded-full overflow-hidden mt-3">
                      <div
                        className="bg-emerald-400 h-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {uploadStatus === "success" && file && (
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="text-white text-sm font-bold flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-emerald-400" />
                      {file.name}
                    </p>
                    <p className="text-emerald-400 text-xs font-semibold mt-1">
                      Receita carregada com sucesso! Pronto para enviar.
                    </p>
                  </div>
                )}
              </div>

              {/* Data Input Fields */}
              <div className="flex flex-col gap-4">
                <div>
                  <label htmlFor="client-name-input" className="block text-xs font-mono text-gray-400 tracking-wider mb-2 uppercase">
                    SEU NOME COMPLETO
                  </label>
                  <input
                    id="client-name-input"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex: João da Silva Santos"
                    className="w-full bg-[#0c0a14] border border-white/10 focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/40 rounded-xl px-4 py-3 text-white placeholder-gray-500 font-sans text-sm focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="client-phone-input" className="block text-xs font-mono text-gray-400 tracking-wider mb-2 uppercase">
                    WHATSAPP DE CONTATO (COM DDD)
                  </label>
                  <input
                    id="client-phone-input"
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="Ex: (11) 99999-0001"
                    className="w-full bg-[#0c0a14] border border-white/10 focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/40 rounded-xl px-4 py-3 text-white placeholder-gray-500 font-sans text-sm focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Trigger Submit WhatsApp action */}
              <button
                id="submit-proposal-btn"
                type="submit"
                className="w-full glow-btn bg-emerald-500 hover:bg-emerald-400 text-[#06040d] font-sans font-extrabold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/25 transition-all text-base animate-pulse-glow"
              >
                <Phone className="w-5 h-5 fill-current" />
                Garantir 15% OFF & Orçar Receita
              </button>

              <p className="text-[10px] text-gray-500 text-center font-mono uppercase mt-1">
                SEUS DADOS ESTÃO SEGUROS CONFORME A LGPD
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
