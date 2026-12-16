import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projetos } from "../data/content";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Projetos() {
  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="section">
      <div className="container-site">
        <SectionHeading
          id="titulo-projetos"
          rotulo={projetos.rotulo}
          titulo={projetos.titulo}
          subtitulo={projetos.subtitulo}
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projetos.itens.map((p, i) => {
            const base = `/projetos/${p.prints}`;
            return (
              <Reveal as="li" key={p.titulo} delay={(i % 3) * 0.08} className="h-full">
                <m.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-ink-card transition-colors duration-300 hover:border-accent/50"
                >
                  {/* Print do computador + print do celular por cima, no canto */}
                  <div className="relative aspect-[8/5] overflow-hidden border-b border-line bg-ink-raised">
                    <img
                      src={`${base}-desktop-720.webp`}
                      srcSet={`${base}-desktop-720.webp 720w, ${base}-desktop.webp 1440w`}
                      sizes="(min-width: 1024px) 352px, (min-width: 768px) 50vw, 100vw"
                      alt={p.alt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div className="absolute right-[5%] top-[20%] w-[23%] overflow-hidden rounded-[10px] border-[3px] border-ink bg-ink shadow-xl shadow-black/50">
                      <img
                        src={`${base}-celular.webp`}
                        alt={`Versão para celular do site ${p.titulo}`}
                        width={390}
                        height={844}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </div>
                    {p.selo && (
                      <span className="absolute left-3 top-3 rounded-md border border-line bg-ink/85 px-2 py-1 font-mono text-[0.6875rem] font-medium uppercase tracking-wider text-muted backdrop-blur-sm">
                        {p.selo}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <ul className="flex flex-wrap gap-2" aria-label="Categorias">
                      {p.tags.map((tag) => (
                        <li key={tag} className="rounded-md border border-line px-2 py-1 font-mono text-xs text-muted">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <h3 className="mt-4 text-xl leading-snug">{p.titulo}</h3>
                    <p className="mt-2 flex-1 text-muted">{p.descricao}</p>

                    {/* Link "esticado": o ::after cobre o card todo, então qualquer clique no card abre o site,
                        mas para teclado e leitor de tela continua sendo um único link. */}
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener"
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border border-line px-4 font-medium text-text transition-colors group-hover:border-accent/60 group-hover:text-accent after:absolute after:inset-0 after:z-10 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-accent focus-visible:after:[outline-offset:-3px]"
                    >
                      Ver site
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                      <span className="sr-only">: {p.titulo} (abre em nova aba)</span>
                    </a>
                  </div>
                </m.article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
