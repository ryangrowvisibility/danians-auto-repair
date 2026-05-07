"use client";

export function ServiceCard({
  no,
  name,
  detail,
  tags,
}: {
  no: string;
  name: string;
  detail: string;
  tags: string[];
}) {
  return (
    <article className="group bg-bg p-8 lg:p-12 flex flex-col gap-8 transition-colors duration-200 hover:bg-bg-alt">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-ink-mute">
          / {no}
        </span>
        <span
          aria-hidden
          className="h-px w-10 bg-rule transition-[width,background-color] duration-300 ease-out group-hover:w-20 group-hover:bg-workshop"
        />
      </div>
      <div>
        <h3 className="font-display font-bold tracking-[-0.025em] text-3xl lg:text-4xl leading-[1.04]">
          {name}
        </h3>
        <p className="mt-5 text-[15px] leading-relaxed text-ink-soft max-w-[55ch]">
          {detail}
        </p>
      </div>
      <ul className="flex flex-wrap gap-2 pt-4 border-t border-rule">
        {tags.map((t) => (
          <li
            key={t}
            className="font-mono text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 border border-rule text-ink-soft"
          >
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}
