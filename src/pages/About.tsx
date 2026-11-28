import React, { useEffect, useState } from "react";
import { BookOpen, Target, Compass, Users, Heart, Linkedin, Mail, FileText, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { supabase } from "@/integrations/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { iniciais } from "@/lib/iniciais";

// Importações de imagens existentes da equipe técnica fixa e carrossel
import equipeImg from "@/assets/grupotec.png"; 
import Slide1 from "@/assets/slide1.png"; 
import Slide2 from "@/assets/slide2.png"; 
import Slide3 from "@/assets/slide3.png"; 
import Slide4 from "@/assets/slide4.png";
import Slide5 from "@/assets/slide5.png"; 
import Slide6 from "@/assets/slide6.png";
import Slide7 from "@/assets/slide7.png";
import Slide8 from "@/assets/slide8.png";
import Slide9 from "@/assets/slide9.png";
import Slide10 from "@/assets/slide10.png";

interface Author {
  id: string;
  name: string;
  photo_url: string;
  linkedin_url: string;
  email: string;
  role_type: 'autor' | 'desenvolvedor' | 'orientador';
  semestre_entrada?: string | null;
}

const TITULOS_MANUAL_AUTOR = [
  "Capa: Como publicar seu artigo no TechIn",
  "Antes de começar: o que separar antes de enviar o artigo",
  "Passo 1: crie a sua conta pela Área do Autor",
  "Passo 2: comece um artigo novo",
  "Passo 3: escolha entre HTML e editor visual",
  "Passo 4: escreva e adicione imagens no texto",
  "Passo 5: como pegar o link de uma imagem",
  "Passo 6: finalize os detalhes do artigo",
  "Passo 7: salve o rascunho ou envie para revisão",
  "Encerramento: espero ter ajudado",
];

const paginasManualAutor = Object.entries(
  import.meta.glob<string>("../assets/manual-autor/*.webp", { eager: true, import: "default" }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, img], i) => ({
    img,
    alt: `Manual do Autor, página ${i + 1} de 10. ${TITULOS_MANUAL_AUTOR[i] ?? ""}`.trim(),
  }));

const SEM_SEMESTRE = "Outros";

function agruparPorSemestre(membros: Author[]) {
  const grupos = new Map<string, Author[]>();
  for (const membro of membros) {
    const chave = membro.semestre_entrada?.trim() || SEM_SEMESTRE;
    grupos.set(chave, [...(grupos.get(chave) ?? []), membro]);
  }
  return [...grupos.entries()].sort(([a], [b]) => {
    if (a === SEM_SEMESTRE) return 1;
    if (b === SEM_SEMESTRE) return -1;
    return b.localeCompare(a);
  });
}

export default function About() {
  const [authors, setAuthors] = useState<Author[]>([]);

  // Buscar autores dinâmicos salvos no Supabase
  useEffect(() => {
    const fetchAuthors = async () => {
      const { data } = await supabase
        .from('authors')
        .select('*')
        .order('name', { ascending: true });
      if (data) setAuthors(data as Author[]);
    };

    fetchAuthors();
  }, []);

  // Filtrar os integrantes dinâmicos por categoria
  const autores = authors.filter(a => a.role_type === 'autor');
  const desenvolvedores = authors.filter(a => a.role_type === 'desenvolvedor');
  const orientadores = authors.filter(a => a.role_type === 'orientador');

  const manualSlides = [
    { id: 1, img: Slide1, alt: "Manual TechIn - Página 1" },
    { id: 2, img: Slide2, alt: "Manual TechIn - Página 2" },
    { id: 3, img: Slide3, alt: "Manual TechIn - Página 3" },
    { id: 4, img: Slide4, alt: "Manual TechIn - Página 4" },
    { id: 5, img: Slide5, alt: "Manual TechIn - Página 5" },
    { id: 6, img: Slide6, alt: "Manual TechIn - Página 6" },
    { id: 7, img: Slide7, alt: "Manual TechIn - Página 7" },
    { id: 8, img: Slide8, alt: "Manual TechIn - Página 8" },
    { id: 9, img: Slide9, alt: "Manual TechIn - Página 9" },
    { id: 10, img: Slide10, alt: "Manual TechIn - Página 10" },
  ];

  return (
    <div className="py-12 bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Cabeçalho Principal */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-primary">
            Sobre o Projeto
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conheça a iniciativa acadêmica por trás do desenvolvimento do nosso portal TechIn.
          </p>
        </div>

        {/* Descrição do Projeto Acadêmico */}
        <Card className="border-border bg-card shadow-sm">
          <CardContent className="pt-6 space-y-4 text-base leading-relaxed">
            <p>
              Este portal é o resultado prático de uma iniciativa desenvolvida dentro da disciplina de{" "}
              <span className="font-semibold text-primary">Tópicos Especiais em Mídias Digitais</span>, 
              relevante ao curso superior de tecnologia em <span className="font-semibold text-primary">Design de Mídias Digitais</span> da{" "}
              <span className="font-semibold text-primary">Fatec Carapicuíba</span>.
            </p>
            <p>
              Nossa proposta vai além da sala de aula: buscamos democratizar o acesso ao ecossistema da inovação tecnológica. Por meio de uma linguagem multinível, conteúdos acessíveis e experiências imersivas (como vídeos e demonstrações interativas), o portal atua como uma ponte viva entre o conhecimento acadêmico e a sociedade, impulsionando a inclusão digital em Carapicuíba e região.
            </p>
          </CardContent>
        </Card>

        {/* Seção de Missão, Visão e Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center space-x-3 pb-2">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Target size={24} />
              </div>
              <CardTitle className="text-xl">Missão</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Desmistificar e disseminar o conhecimento sobre tecnologias contemporâneas de forma didática, ética e acessível. Nosso compromisso é produzir conteúdos práticos e de utilidade pública que preparem estudantes, apoiem educadores e capacitem micro e pequenos empreendedores locais para os desafios e oportunidades do futuro digital.  
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center space-x-3 pb-2">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Compass size={24} />
              </div>
              <CardTitle className="text-xl">Visão</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Ser uma plataforma de referência em extensão universitária e divulgação científica no campo do Design e da Tecnologia. Buscamos consolidar o portal como um recurso educativo aberto essencial para a comunidade local e acadêmica, destacando o potencial dos alunos como protagonistas da transformação digital e social.
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center space-x-3 pb-2">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <BookOpen size={24} />
              </div>
              <CardTitle className="text-xl">Valores</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Impacto Social e Caráter Extensionista: Todo conhecimento gerado deve transbordar os muros da faculdade, gerando valor prático, inclusão e desenvolvimento para a comunidade. Colaboração e Sinergia: Estimulamos o trabalho em equipe matricial, o respeito aos diferentes saberes (técnicos e criativos) e a responsabilidade coletiva.
            </CardContent>
          </Card>
        </div>

        {/* --- MANUAL DE IDENTIDADE VISUAL (SLIDER) --- */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-border pb-2">
            <BookOpen className="text-primary" size={24} />
            <h2 className="text-2xl font-bold tracking-tight">Manual de Identidade Visual</h2>
          </div>
          
          <div className="w-full relative px-10">
            <Carousel className="w-full shadow-sm rounded-xl overflow-hidden border border-border bg-card">
              <CarouselContent>
                {manualSlides.map((slide) => (
                  <CarouselItem key={slide.id}>
                    <div className="relative aspect-[16/9] w-full bg-muted flex items-center justify-center">
                      {slide.img ? (
                        <img
                          src={slide.img}
                          alt={slide.alt}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="text-center p-6 text-muted-foreground text-sm">
                          {slide.alt} <br />
                          <span className="text-xs opacity-75">(Pronto para receber o arquivo de imagem)</span>
                        </div>
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 bg-popover/80 text-popover-foreground hover:bg-popover hover:text-popover-foreground shadow-sm border border-border" />
              <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 bg-popover/80 text-popover-foreground hover:bg-popover hover:text-popover-foreground shadow-sm border border-border" />
            </Carousel>
          </div>

          {/* INTEGRADO: Créditos do Manual inseridos logo abaixo do Carrossel */}
          <div className="text-right px-10">
            <p className="text-xs text-muted-foreground italic">
              Desenvolvido por: Quéren Hapuque, Victoria Vieira Resende.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2">
            <div className="flex items-center space-x-3">
              <FileText className="text-primary" size={24} aria-hidden="true" />
              <h2 className="text-2xl font-bold tracking-tight">Manual do Autor</h2>
            </div>
            <a
              href="/manual-do-autor-techin.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Download size={16} aria-hidden="true" />
              Baixar em PDF
            </a>
          </div>
          <p className="text-muted-foreground">
            Passo a passo para criar sua conta, escrever seu artigo e enviar para revisão.
          </p>

          <div className="w-full relative px-10">
            <Carousel className="w-full shadow-sm rounded-xl overflow-hidden border border-border bg-card">
              <CarouselContent>
                {paginasManualAutor.map((pagina) => (
                  <CarouselItem key={pagina.img}>
                    <div className="relative aspect-[16/9] w-full bg-muted flex items-center justify-center">
                      <img src={pagina.img} alt={pagina.alt} loading="lazy" className="w-full h-full object-contain" />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 bg-popover/80 text-popover-foreground hover:bg-popover hover:text-popover-foreground shadow-sm border border-border" />
              <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 bg-popover/80 text-popover-foreground hover:bg-popover hover:text-popover-foreground shadow-sm border border-border" />
            </Carousel>
          </div>

          <div className="text-right px-10">
            <p className="text-xs text-muted-foreground italic">
              Desenvolvido por: Camila Helena Nogueira.
            </p>
          </div>
        </div>


        {/* --- NOVA SEÇÃO DINÂMICA: AUTORES, DESENVOLVEDORES E ORIENTADORES (ABAIXO DA EQUIPE TÉCNICA) --- */}
        {(orientadores.length > 0 || autores.length > 0 || desenvolvedores.length > 0) && (
          <section className="space-y-12 pt-4">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-primary">Créditos e Colaboradores</h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                Conheça todo o time responsável pela criação desse portal em questão de conteúdo, desenvolvimento e orientação.
              </p>
            </div>

            {/* Bloco de Orientadores */}
            {orientadores.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold border-b pb-2 text-primary/90">Orientadores</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {orientadores.map(renderMemberCard)}
                </div>
              </div>
            )}

            {renderSecaoPorSemestre("Autores", autores)}

            {renderSecaoPorSemestre("Desenvolvedores", desenvolvedores)}
          </section>
        )}

      </div>
    </div>
  );
}

function renderSecaoPorSemestre(titulo: string, membros: Author[]) {
  if (membros.length === 0) return null;
  const grupos = agruparPorSemestre(membros);
  const semDivisao = grupos.length === 1 && grupos[0][0] === SEM_SEMESTRE;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold border-b pb-2 text-primary/90">{titulo}</h3>
      {semDivisao ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {membros.map(renderMemberCard)}
        </div>
      ) : (
        <div className="space-y-8">
          {grupos.map(([semestre, lista]) => (
            <div key={semestre} className="space-y-4">
              <h4 className="text-base font-semibold text-muted-foreground">
                {semestre === SEM_SEMESTRE ? semestre : `Turma ${semestre}`}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {lista.map(renderMemberCard)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function renderMemberCard(member: Author) {
  return (
    <div key={member.id} className="flex flex-col items-center p-6 bg-card border rounded-xl shadow-sm text-center space-y-4 hover:shadow-md transition-shadow">
      <Avatar className="w-24 h-24 border-2 border-primary/20">
        <AvatarImage src={member.photo_url || undefined} alt="" className="object-cover" />
        <AvatarFallback className="bg-chip text-chip-foreground text-2xl font-semibold" aria-hidden="true">
          {iniciais(member.name)}
        </AvatarFallback>
      </Avatar>
      <div>
        <h4 className="font-semibold text-lg leading-tight">{member.name}</h4>
        <p className="text-xs text-muted-foreground capitalize mt-1 px-2 py-0.5 bg-secondary rounded-full inline-block">
          {member.role_type}
        </p>
      </div>
      
      <div className="flex items-center space-x-3 pt-2">
        {member.linkedin_url && (
          <a
            href={member.linkedin_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn de ${member.name} (abre em nova aba)`}
            className="rounded-sm p-0.5 text-muted-foreground hover:text-primary transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ring"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </a>
        )}
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            aria-label={`Enviar e-mail para ${member.name}`}
            className="rounded-sm p-0.5 text-muted-foreground hover:text-primary transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ring"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
