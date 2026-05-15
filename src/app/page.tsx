"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { 
  Menu, X, ChevronRight, Activity, 
  Factory, Stethoscope, Building2, Zap, Cog, CheckCircle2, Server, Briefcase, Plus, Minus, Store
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";

export function ImageCarousel({ images, alt }: { images: string[], alt: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Muda a cada 4 segundos
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={images[currentIndex]}
            alt={`${alt} - Slide ${currentIndex + 1}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function HeroCarousel() {
  const images = [
    { src: "./hero/hero_tecnicos.png", alt: "Técnicos montando dutos de ar condicionado" },
    { src: "./hero/hero_galpao.png", alt: "Alinhamento de dezenas de metros de dutos em galpão logístico" },
    { src: "./hero/hero_tecnologia.png", alt: "Máquina de corte a laser automatizada na fábrica" }
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Muda a cada 5 segundos
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.05 }}
          exit={{ opacity: 0 }}
          transition={{ 
            opacity: { duration: 1.5, ease: "easeInOut" },
            scale: { duration: 5.5, ease: "linear" } 
          }}
          className="absolute inset-0"
        >
          <img
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E1E1E] via-[#1E1E1E]/80 to-transparent z-10"></div>
    </div>
  );
}

const accordionData = [
  {
    title: "Fabricação Automatizada de Dutos",
    content: "Esqueça métodos ultrapassados. Utilizamos maquinário automatizado de corte a laser que garante máxima precisão geométrica e uma economia de até 20% no aproveitamento do aço para a sua obra."
  },
  {
    title: "Instalação de Ar Condicionado Central e HVAC",
    content: "Especialistas na montagem e instalação de sistemas de Água Gelada, Expansão Direta, MPU e TDC. Executamos projetos de grande escala para shoppings, indústrias e galpões logísticos com rigoroso controle de qualidade e cumprimento de prazos."
  },
  {
    title: "Climatização para Ambientes Controlados",
    content: "Dominamos a complexidade de obras para o setor de saúde e tecnologia. Executamos projetos para hospitais, laboratórios, salas limpas e datacenters, garantindo a qualidade do ar, controle rigoroso de temperatura e diferenciação de pressão."
  },
  {
    title: "Gestão e Acompanhamento In Loco",
    content: "Não somos apenas fornecedores, somos o braço direito da sua engenharia. Contamos com equipes técnicas altamente especializadas que realizam o acompanhamento in loco da obra, mitigando riscos trabalhistas e operacionais no canteiro."
  }
];

export function SolutionsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full flex flex-col gap-3 mt-8">
      {accordionData.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none group"
            >
              <span className={`font-bold text-lg md:text-xl transition-colors ${isOpen ? 'text-[var(--color-primary)]' : 'text-[var(--color-dark)] group-hover:text-[var(--color-primary)]'}`}>
                {item.title}
              </span>
              <motion.div
                initial={false}
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className={`flex-shrink-0 ml-4 p-1 rounded-full ${isOpen ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'bg-gray-100 text-gray-500 group-hover:bg-[var(--color-primary)]/10 group-hover:text-[var(--color-primary)]'} transition-colors`}
              >
                {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </motion.div>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="p-5 md:p-6 pt-0 text-gray-600 text-base md:text-lg leading-relaxed">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Cabeçalho (Header / Navbar) */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-white/90 backdrop-blur-md shadow-sm py-3" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-48 h-12">
              <Image 
                src="/logo_campello_guimaraes.png" 
                alt="Campello Guimarães" 
                fill 
                className={`object-contain object-left transition-all duration-300 ${!isScrolled ? "brightness-0 invert" : ""}`} 
              />
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { label: "Quem Somos", href: "#quem-somos" },
              { label: "Tecnologia", href: "#tecnologia" },
              { label: "Áreas de Atuação", href: "#areas-de-atuacao" },
              { label: "Clientes", href: "#clientes" }
            ].map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-[var(--color-primary)] ${
                  isScrolled ? "text-[var(--color-steel)]" : "text-white/90"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button className={isScrolled ? "" : "shadow-lg shadow-black/20"}>
              Fale com um Especialista
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? "text-[var(--color-dark)]" : "text-white"} />
            ) : (
              <Menu className={isScrolled ? "text-[var(--color-dark)]" : "text-white"} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t flex flex-col p-4">
            {[
              { label: "Quem Somos", href: "#quem-somos" },
              { label: "Tecnologia", href: "#tecnologia" },
              { label: "Áreas de Atuação", href: "#areas-de-atuacao" },
              { label: "Clientes", href: "#clientes" }
            ].map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="py-3 text-[var(--color-dark)] font-medium border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button className="mt-4 w-full">Entre em Contato</Button>
          </div>
        )}
      </header>

      <main className="flex-grow flex flex-col">

      {/* 2. Destaque Inicial (Hero Section) */}
      <section className="relative min-h-screen flex items-center pt-32 pb-16 md:pt-20 md:pb-0 bg-[var(--color-dark)] overflow-hidden">
        {/* Background Dinâmico com Slider e Ken Burns */}
        <HeroCarousel />

        <div className="container relative z-20 mx-auto px-4 md:px-8 max-w-7xl">
          <motion.div 
            className="w-full lg:max-w-[55%]"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div 
              variants={fadeInUp} 
              className="mb-6 inline-block px-4 py-1.5 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-semibold text-sm md:text-base uppercase tracking-wider"
            >
              Fabricação e Montagem de Dutos e Acessórios
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] mb-4 md:mb-6"
            >
              Engenharia em <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-orange-300">
                climatização de alta performance.
              </span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed"
            >
              Projetamos, fabricamos e instalamos sistemas HVAC. Fabricacao própria de MPU, TDC e demais dutos com tecnologia e mão de obra especializada. Nossa operação une automatizacao, controle de qualidade e execução eficiente para entregar desempenho, segurança e economia em grandes empreendimentos.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Button size="lg" className="shadow-[0_0_20px_rgba(232,93,4,0.4)]">
                Falar com um Especialista
              </Button>
              <Button size="lg" variant="outline">
                Portfólio de Obras
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. Seção: Nossas Soluções B2B */}
      <Section id="solucoes" variant="light" className="bg-gray-50">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="flex flex-col"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-dark)] mb-6 leading-tight">
              Mais de 15 anos de excelência em <br className="hidden lg:block"/><span className="text-[var(--color-primary)]">infraestrutura térmica e climatização.</span>
            </h2>
            <div className="w-20 h-1.5 bg-[var(--color-primary)] mb-6"></div>
            <p className="text-lg md:text-xl text-gray-600 mb-2 leading-relaxed font-medium">
              Soluções completas de ponta a ponta para garantir o cronograma e o orçamento da sua construtora.
            </p>
            
            <SolutionsAccordion />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="relative w-full aspect-[4/5] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image 
              src="./engenheiro_b2b.png" 
              alt="Engenheiro in loco acompanhando projeto de climatização B2B"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
            {/* Overlay sutil para dar acabamento B2B premium */}
            <div className="absolute inset-0 border border-black/10 rounded-2xl pointer-events-none"></div>
          </motion.div>
        </div>
      </Section>

      {/* 4. Seção: Quem Somos */}
      <Section id="quem-somos" variant="default">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)] mb-6">Quem Somos</h2>
            <div className="w-20 h-1.5 bg-[var(--color-primary)] mb-8"></div>
            <p className="text-lg text-[var(--color-steel)] mb-8 leading-relaxed">
              Com mais de 15 anos no mercado, a Campello Guimarães destaca-se como referência na engenharia e serviços de climatização. Nossa equipe técnica in loco garante que cada projeto atinja a excelência, combinando experiência profunda com inovação constante.
            </p>
            
            <ul className="space-y-4">
              {[
                "Fabricação própria de dutos e com sistema de corte a laser.",
                "Equipe de montagem e mecânica fixa.",
                "Equipe de engenharia e projetos.",
                "Projetos sob medida para sua necessidade."
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                  <span className="text-[var(--color-steel)] font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative shadow-2xl">
              <Image 
                src="/about_us.png" 
                alt="Nossa infraestrutura e equipe"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decoração Flutuante */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl animate-bounce">
              <div className="text-4xl font-bold text-[var(--color-primary)]">+15</div>
              <div className="text-sm font-medium text-[var(--color-steel)]">Anos de Experiência</div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* 4. Seção: Tecnologia de Corte (Destaque de Valor) */}
      <Section id="tecnologia" variant="dark" className="relative">
        <div className="text-center mb-16 relative z-10">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Tecnologia de Corte a Laser
          </motion.h2>
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Automatização que revoluciona o processo construtivo da sua rede de dutos.
          </motion.p>
        </div>

        {/* Media / Video Placeholder */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden mb-20 shadow-2xl border border-white/10"
        >
          <Image 
            src="/tech_plasma.png" 
            alt="Máquina de Corte a Laser Automatizada"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[var(--color-primary)]/10 mix-blend-overlay"></div>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8 relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {[
            { icon: <Zap className="w-8 h-8"/>, title: "Alta Produtividade", desc: "Aumento significativo da produtividade na obra com cortes rápidos e perfeitos." },
            { icon: <Cog className="w-8 h-8"/>, title: "Aproveitamento Máximo", desc: "Software inteligente que garante o aproveitamento extremo da matéria-prima." },
            { icon: <Activity className="w-8 h-8"/>, title: "Economia de até 20%", desc: "Redução drástica de custos na fabricação e montagem de toda a rede de dutos." }
          ].map((card) => (
            <motion.div key={card.title} variants={fadeInUp} className="group">
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm text-white h-full hover:bg-white/10 transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center mb-4 text-[var(--color-primary)] group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <CardTitle className="text-white text-xl">{card.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-400">
                  <p>{card.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* 5. Seção: Áreas de Atuação */}
      <Section id="areas-de-atuacao" variant="stripes">
        <div className="text-center mb-16">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-3xl md:text-5xl font-bold text-[var(--color-dark)]"
          >
            Áreas de Atuação
          </motion.h2>
          <div className="w-20 h-1.5 bg-[var(--color-primary)] mx-auto mt-6"></div>
        </div>

        <motion.div 
          className="flex flex-col gap-0 shadow-2xl rounded-lg overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {[
            { title: "Hospitais", icon: <Stethoscope className="w-5 h-5" />, desc: "Garantia da qualidade do ar, controle rígido de pressão, temperatura e umidade relativa.", images: ["./areas/hospitais.png", "./areas/hospitais.jpg"] },
            { title: "Indústrias", icon: <Factory className="w-5 h-5" />, desc: "Atendimento técnico minucioso às necessidades específicas do processo produtivo.", images: ["./areas/industrias.png", "./areas/industrias_2.png"] },
            { title: "Laboratórios", icon: <Activity className="w-5 h-5" />, desc: "Estruturação de salas limpas, ambientes controlados e prevenção de contaminação.", images: ["./areas/laboratorios.png", "./areas/laboratorios_2.png"] },
            { title: "Hotéis", icon: <Building2 className="w-5 h-5" />, desc: "Soluções inteligentes ligadas ao conforto termoacústico e características do empreendimento.", images: ["./areas/hoteis.png", "./areas/hoteis.jpg"] },
            { title: "Edifícios Corporativos", icon: <Briefcase className="w-5 h-5" />, desc: "Climatização eficiente para grandes lajes corporativas, priorizando o conforto e a produtividade.", images: ["./areas/edificios_corporativos.png", "./areas/edificios_corporativos_2.png"] },
            { title: "Data Centers", icon: <Server className="w-5 h-5" />, desc: "Controle de temperatura de precisão para garantir a máxima disponibilidade e segurança dos servidores.", images: ["./areas/data_centers.png", "./areas/data_centers_2.png"] },
            { title: "Shopping Centers", icon: <Store className="w-5 h-5" />, desc: "Climatização ideal para grandes vãos, lojas e praças de alimentação, com foco no conforto e eficiência energética.", images: ["./areas/shopping_center_1.png", "./areas/shopping_center_2.png"] }
          ].map((area, idx) => (
            <motion.div 
              key={area.title} 
              variants={fadeInUp} 
              className={`flex flex-col-reverse ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} bg-white group hover:bg-gray-50 transition-colors duration-300`}
            >
              {/* Lado da Imagem */}
              <div className="relative w-full md:w-1/2 h-64 md:h-[350px] overflow-hidden">
                <ImageCarousel images={area.images} alt={area.title} />
                
                <div className="absolute bottom-0 w-full bg-[var(--color-dark)]/80 backdrop-blur-sm text-white py-3 px-6 flex items-center justify-between opacity-90 group-hover:bg-[var(--color-primary)] transition-colors duration-300 z-10">
                  <div className="flex items-center gap-2 font-medium tracking-wider text-sm">
                    {area.icon}
                    <span>PROJETOS EM {area.title.toUpperCase()}</span>
                  </div>
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
              
              {/* Lado do Texto */}
              <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-12 lg:p-16">
                <div className="max-w-md w-full">
                  <div className="bg-[var(--color-dark)] text-white px-6 py-4 mb-6 uppercase font-bold text-2xl tracking-wide w-full border-l-4 border-[var(--color-primary)] shadow-md">
                    {area.title}
                  </div>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* 6. Seção: Nossos Clientes (Prova Social) */}
      <Section id="clientes" variant="default" className="py-16 md:py-20 overflow-hidden">
        <div className="text-center mb-12">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-2xl md:text-3xl font-bold text-[var(--color-dark)]"
          >
            Alguns de Nossos Clientes
          </motion.h2>
        </div>
        
        <div className="relative flex overflow-hidden w-full group">
          <motion.div 
            className="flex items-center gap-16 whitespace-nowrap min-w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                {[
                  { src: "/logos/Grupo Assim.png", alt: "Grupo Assim Saúde" },
                  { src: "/logos/IBF.png", alt: "IBF" },
                  { src: "/logos/LOGO_HORIZONTAL-PRETO-Custodio-.png", alt: "Custódio Soluções" },
                  { src: "/logos/Lafem Engenharia contorno.png", alt: "Lafem Engenharia" },
                  { src: "/logos/fcc.png", alt: "FCC" },
                  { src: "/logos/trini engenharia.png", alt: "Trini Engenharia" },
                  { src: "/logos/supermecado mega box.png", alt: "Supermercado Mega Box" },
                ].map((logo, idx) => (
                  <div key={`${i}-${idx}`} className="relative w-48 h-24 flex-shrink-0 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform duration-300">
                    <img src={logo.src} alt={logo.alt} className="max-w-full max-h-full object-contain" />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </Section>
      </main>

      {/* 7. Rodapé (Footer) e Formulário de Contato */}
      <footer id="contato" className="bg-[var(--color-dark)] text-white relative">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Coluna Esquerda: Formulário */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl font-bold mb-8">Entre em Contato</h2>
              <form 
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Mensagem enviada com sucesso!");
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Nome Completo" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors" required />
                  <input type="email" placeholder="E-mail Profissional" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Empresa" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors" />
                  <input type="tel" placeholder="Telefone" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors" required />
                </div>
                <textarea placeholder="Como podemos ajudar no seu projeto?" rows={4} className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors resize-none" required></textarea>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Enviar Mensagem
                </Button>
              </form>
            </motion.div>

            {/* Coluna Direita: Info */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex flex-col justify-center"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-56 h-16">
                  <Image 
                    src="/logo_campello_guimaraes.png" 
                    alt="Campello Guimarães" 
                    fill 
                    className="object-contain object-left brightness-0 invert" 
                  />
                </div>
              </div>
              
              <p className="text-gray-400 text-lg mb-8 max-w-md">
                Especialistas em projetos de HVAC
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-[var(--color-primary)]">
                    <Zap className="w-5 h-5"/>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Atendimento Especializado</div>
                    <div className="text-xl font-medium text-white">21 97167-3546</div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 md:px-8 max-w-7xl py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Campello Guimarães Engenharia e Serviços. Todos os direitos reservados.</p>
            <a href="/politicas-de-privacidade" className="hover:text-white transition-colors">Políticas de Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
