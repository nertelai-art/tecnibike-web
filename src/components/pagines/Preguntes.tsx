import guia from '@/components/botiga/GuiaCategoria.module.css';

/** Les preguntes freqüents d'una pàgina, plegades. Les dades estructurades les posa la pàgina. */
export function PreguntesPagina({ id, titol, items }: { id: string; titol: string; items: readonly { pregunta: string; resposta: string }[] }) {
  return (
    <section className={guia.bloc} aria-labelledby={id}>
      <h2 id={id} className={guia.titol}>
        {titol}
      </h2>
      <div className={guia.preguntes}>
        {items.map((p) => (
          <details key={p.pregunta}>
            <summary>{p.pregunta}</summary>
            <p>{p.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
