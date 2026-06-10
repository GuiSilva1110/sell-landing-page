import { motion } from "framer-motion";
import {
  Activity,
  Brain,
  Camera,
  Check,
  Crown,
  Dumbbell,
  Flame,
  ShieldCheck,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";

const CHECKOUT_URL = "https://pay.kiwify.com.br/SEU-LINK-AQUI";
const APP_URL = "https://zhapeforge-ai.vercel.app";

function goCheckout() {
  window.open(CHECKOUT_URL, "_blank");
}

export default function App() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      <Header />

      <section className="relative pt-32 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#7c3aed55,transparent_35%),radial-gradient(circle_at_right,#f59e0b33,transparent_25%)]" />

        <div className="relative max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-200 mb-6">
              <Sparkles size={16} />
              Oferta Founder por tempo limitado
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
              Transforme seu corpo com{" "}
              <span className="text-violet-400">Inteligência Artificial</span>
            </h1>

            <p className="mt-6 text-lg text-zinc-300 max-w-xl">
              Treinos inteligentes, nutrição personalizada, scanner de refeições
              e evolução corporal em uma única plataforma.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={goCheckout}
                className="rounded-2xl bg-violet-500 px-7 py-4 font-black hover:bg-violet-400 transition shadow-lg shadow-violet-500/20"
              >
                Quero acesso vitalício
              </button>

              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 px-7 py-4 font-bold hover:bg-white/5 transition text-center"
              >
                Acessar plataforma
              </a>
            </div>

            <p className="mt-5 text-sm text-zinc-500">
              Pagamento único · Garantia de 7 dias · Acesso vitalício
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <ProductMockup />

            <div className="absolute -bottom-6 -left-4 sm:-left-8 rounded-3xl border border-amber-400/30 bg-amber-400 text-zinc-950 p-5 shadow-xl">
              <p className="text-sm font-bold">De R$297</p>
              <p className="text-4xl font-black">R$47</p>
              <p className="text-xs font-bold">Acesso vitalício</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="beneficios">
        <SectionTitle
          eyebrow="O problema"
          title="Você treina, mas não sabe se está evoluindo de verdade?"
          text="A maioria das pessoas falha porque não tem plano claro, não acompanha a alimentação e não mede a evolução."
        />

        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-5 pb-24">
          <Problem>Não sabe qual treino seguir</Problem>
          <Problem>Não sabe quantas calorias consumir</Problem>
          <Problem>Não acompanha sua evolução corporal</Problem>
        </div>
      </section>

      <SectionTitle
        eyebrow="A solução"
        title="Tudo que você precisa em uma única plataforma"
        text="O ShapeForge AI junta treino, nutrição e evolução visual para acelerar seus resultados."
      />

      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-5 pb-24">
        <Feature
          icon={<Dumbbell />}
          title="Treinos IA"
          text="Planos diferentes por objetivo: hipertrofia, força, condicionamento, emagrecimento e calistenia."
        />
        <Feature
          icon={<Utensils />}
          title="Nutrição"
          text="Controle calorias, proteínas, carboidratos e gorduras diariamente."
        />
        <Feature
          icon={<Camera />}
          title="Análise corporal"
          text="Envie fotos e acompanhe sua evolução visual com Shape Score."
        />
        <Feature
          icon={<Brain />}
          title="AI Coach"
          text="Receba um plano mais claro para evoluir nos próximos 90 dias."
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid lg:grid-cols-3 gap-5">
          <Step
            number="01"
            title="Crie sua conta"
            text="Entre na plataforma e configure seu objetivo."
          />
          <Step
            number="02"
            title="Receba seu plano"
            text="Gere treino e estratégia alimentar com IA."
          />
          <Step
            number="03"
            title="Acompanhe sua evolução"
            text="Registre fotos, refeições e progresso."
          />
        </div>
      </section>

      <section id="oferta" className="max-w-6xl mx-auto px-4 pb-24">
        <div className="rounded-[2rem] border border-amber-400/30 bg-gradient-to-br from-amber-500/20 via-zinc-900 to-zinc-950 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute right-0 top-0 h-72 w-72 bg-amber-400/20 blur-3xl rounded-full" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400 text-zinc-950 px-4 py-2 text-sm font-black mb-6">
              <Crown size={16} />
              Founder Pass
            </div>

            <h2 className="text-4xl md:text-6xl font-black">
              Acesso vitalício por R$47
            </h2>

            <p className="text-zinc-300 mt-4 max-w-2xl mx-auto">
              Oferta de lançamento para os primeiros usuários do ShapeForge AI.
            </p>

            <div className="grid md:grid-cols-2 gap-3 max-w-2xl mx-auto mt-8 text-left">
              <Item>Treinos inteligentes ilimitados</Item>
              <Item>Nutrição personalizada</Item>
              <Item>Análise corporal com Shape Score</Item>
              <Item>Scanner de refeições</Item>
              <Item>Evolução visual</Item>
              <Item>Atualizações futuras inclusas</Item>
            </div>

            <div className="mt-8">
              <p className="text-zinc-500 line-through text-xl">De R$297</p>
              <p className="text-6xl font-black text-amber-300">R$47</p>
              <p className="text-zinc-400">pagamento único</p>
            </div>

            <button
              onClick={goCheckout}
              className="mt-8 rounded-2xl bg-amber-400 px-8 py-4 font-black text-zinc-950 hover:bg-amber-300 transition"
            >
              Garantir meu acesso agora
            </button>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-zinc-400">
              <ShieldCheck size={18} className="text-emerald-400" />
              Garantia de 7 dias pela Kiwify
            </div>
          </div>
        </div>
      </section>

      <FAQ />

      <footer className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">
        ShapeForge AI © 2026 — Evolução física com inteligência artificial.
      </footer>
    </main>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-black">
          ShapeForge <span className="text-violet-400">AI</span>
        </h1>

        <div className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
          <a href="#beneficios" className="hover:text-white">
            Benefícios
          </a>
          <a href="#oferta" className="hover:text-white">
            Oferta
          </a>
          <a href="#faq" className="hover:text-white">
            FAQ
          </a>
        </div>

        <button
          onClick={goCheckout}
          className="rounded-xl bg-violet-500 px-4 py-2 text-sm font-bold hover:bg-violet-400 transition"
        >
          Garantir acesso
        </button>
      </div>
    </header>
  );
}

function ProductMockup() {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-zinc-900 p-4 shadow-2xl">
      <div className="rounded-[1.5rem] bg-zinc-950 p-5">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <MiniMetric icon={<Flame />} label="Calorias" value="2.240 kcal" />
          <MiniMetric icon={<Activity />} label="Shape Score" value="82/100" />
          <MiniMetric icon={<Dumbbell />} label="Treino" value="ABCDE" />
          <MiniMetric icon={<Utensils />} label="Proteína" value="168g" />
        </div>

        <div className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-zinc-900 p-5">
          <p className="text-violet-200 text-sm font-bold">
            Plano gerado por IA
          </p>

          <h3 className="text-2xl font-black mt-2">Evolução em 90 dias</h3>

          <p className="text-zinc-400 text-sm mt-2">
            Treino + nutrição + acompanhamento visual.
          </p>

          <div className="mt-5 space-y-3">
            <Progress label="Treino" value="86%" />
            <Progress label="Nutrição" value="74%" />
            <Progress label="Consistência" value="91%" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniMetric({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
      <div className="text-violet-300 mb-2">{icon}</div>
      <p className="text-xs text-zinc-500">{label}</p>
      <p className="font-black">{value}</p>
    </div>
  );
}

function Progress({ label, value }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-zinc-400 mb-1">
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
        <div className="h-full bg-violet-400" style={{ width: value }} />
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <section className="max-w-4xl mx-auto px-4 text-center pb-10">
      <p className="text-violet-300 font-bold">{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-black mt-3">{title}</h2>
      <p className="text-zinc-400 mt-4">{text}</p>
    </section>
  );
}

function Problem({ children }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6 text-zinc-300">
      ❌ {children}
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6 hover:border-violet-400/40 transition">
      <div className="h-12 w-12 rounded-2xl bg-violet-500 flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-black">{title}</h3>
      <p className="text-zinc-400 text-sm mt-3 leading-relaxed">{text}</p>
    </div>
  );
}

function Step({ number, title, text }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <p className="text-violet-300 font-black text-3xl">{number}</p>
      <h3 className="text-xl font-black mt-4">{title}</h3>
      <p className="text-zinc-400 mt-2">{text}</p>
    </div>
  );
}

function Item({ children }) {
  return (
    <p className="flex items-center gap-2 text-zinc-200">
      <Check size={18} className="text-emerald-400" />
      {children}
    </p>
  );
}

function FAQ() {
  const items = [
    [
      "Preciso de academia?",
      "Não. A plataforma pode gerar treinos para academia, casa e diferentes objetivos.",
    ],
    [
      "Sou iniciante, serve para mim?",
      "Sim. O ShapeForge AI trabalha com níveis iniciante, intermediário e avançado.",
    ],
    [
      "Tem mensalidade?",
      "A oferta Founder é pagamento único com acesso vitalício.",
    ],
    [
      "Funciona no celular?",
      "Sim. Você pode acessar pelo navegador do celular, tablet ou computador.",
    ],
  ];

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 pb-24">
      <h2 className="text-4xl font-black text-center mb-10">
        Dúvidas frequentes
      </h2>

      <div className="space-y-4">
        {items.map(([q, a]) => (
          <div
            key={q}
            className="rounded-2xl border border-white/10 bg-zinc-900 p-5"
          >
            <h3 className="font-black flex items-center gap-2">
              <Star size={16} className="text-amber-300" />
              {q}
            </h3>

            <p className="text-zinc-400 mt-2">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}