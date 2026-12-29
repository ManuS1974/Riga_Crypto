import { SearchHit } from '../types';
import { POEM_STANZAS } from './poemData';
import {
  CONCEPTIA_POEZIE_CONTENT,
  CRT_LITERAR_ARG_CONTENT,
  CRT_LITERAR_GENERAL_CONTENT,
  DICTIONARY_ENTRIES,
  ESEU_STRUCTURE_SECTIONS,
  INCHEIERE_CONTENT,
  INTRODUCERE_CONTENT,
  LIMBAJ_CONTENT,
  LITERARY_CONCEPTS,
  OPINII_CRITICE,
  OPOZITII_SIMETRII_CONTENT,
  RECURENTA_CONTENT,
  SPECIA_CONTENT,
  STRUCTURA_CONTENT,
  TEMA_CONTENT,
  TITLUL_CONTENT,
} from './studyData';

let cachedIndex: SearchHit[] | null = null;

export function getSearchIndex(): SearchHit[] {
  if (cachedIndex) return cachedIndex;

  const hits: SearchHit[] = [];

  // 1. Poem stanzas
  for (const s of POEM_STANZAS) {
    hits.push({
      id: `poem-${s.number}`,
      section: 'text',
      sectionLabel: 'Poezia',
      title: `str. ${s.number}`,
      snippet: s.lines.map((l) => l.text).join(' / '),
    });
  }

  // 2. Introducere
  INTRODUCERE_CONTENT.paragraphs.forEach((p, idx) => {
    hits.push({
      id: `intro-${idx}`,
      section: 'introducere',
      sectionLabel: 'Introducere',
      title: 'Introducere',
      snippet: p,
    });
  });

  // 3a. Crt. lit-date generale
  CRT_LITERAR_GENERAL_CONTENT.overview.forEach((p, idx) => {
    hits.push({
      id: `crt-gen-${idx}`,
      section: 'crt-lit-general',
      sectionLabel: 'Crt. lit-date generale',
      title: 'Modernismul poetic — repere teoretice',
      snippet: p,
    });
  });
  CRT_LITERAR_GENERAL_CONTENT.authorities.forEach((a, idx) => {
    hits.push({
      id: `crt-auth-${idx}`,
      section: 'crt-lit-general',
      sectionLabel: 'Crt. lit-date generale',
      title: `${a.author} — ${a.work}`,
      snippet: a.text,
    });
  });

  // 3b. Crt. lit-argumente
  CRT_LITERAR_ARG_CONTENT.arguments.forEach((arg) => {
    hits.push({
      id: `crt-arg-${arg.number}`,
      section: 'crt-lit-arg',
      sectionLabel: 'Crt. lit-argumente',
      title: arg.heading,
      snippet: `${arg.explanation} ${arg.increatNote ? `${arg.increatNote.heading}: ${arg.increatNote.text}` : ''} ${arg.examples.map((e) => `${e.label}: ${e.quote}`).join(' ')}`,
    });
  });

  // 4. Structura
  STRUCTURA_CONTENT.sequences.forEach((seq) => {
    hits.push({
      id: `str-${seq.roman}`,
      section: 'structura',
      sectionLabel: 'Structura',
      title: `${seq.roman} (${seq.stanzaLabel}) — ${seq.label}`,
      snippet: seq.paragraphs.join(' '),
    });
  });

  // 5. Titlul
  TITLUL_CONTENT.paragraphs.forEach((p, idx) => {
    hits.push({
      id: `titlu-${idx}`,
      section: 'titlul',
      sectionLabel: 'Titlul',
      title: 'Titlul operei',
      snippet: p,
    });
  });

  // 5b. Tema lit.
  TEMA_CONTENT.paragraphs.forEach((p, idx) => {
    hits.push({
      id: `tema-p-${idx}`,
      section: 'tema',
      sectionLabel: 'Tema lit.',
      title: 'Tema literară',
      snippet: p,
    });
  });
  TEMA_CONTENT.axes.forEach((ax, idx) => {
    hits.push({
      id: `tema-ax-${idx}`,
      section: 'tema',
      sectionLabel: 'Tema lit.',
      title: ax.heading,
      snippet: `${ax.quote} — ${ax.explanation}`,
    });
  });

  // 6. Specia
  SPECIA_CONTENT.definitionParagraphs.forEach((p, idx) => {
    hits.push({
      id: `specia-def-${idx}`,
      section: 'specia',
      sectionLabel: 'Specia',
      title: 'baladă cultă — definiție',
      snippet: p,
    });
  });
  SPECIA_CONTENT.specifics.forEach((sp, idx) => {
    hits.push({
      id: `specia-sp-${idx}`,
      section: 'specia',
      sectionLabel: 'Specia',
      title: sp.heading,
      snippet: `${sp.text} ${sp.quote}`,
    });
  });

  // 7. Limbaj artistic
  LIMBAJ_CONTENT.categories.forEach((cat) => {
    cat.items.forEach((it, idx) => {
      hits.push({
        id: `limbaj-${cat.heading}-${idx}`,
        section: 'limbaj',
        sectionLabel: 'Limbaj artistic',
        title: `${cat.heading}: ${it.name}`,
        snippet: `${it.quote} — ${it.interpretation}`,
      });
    });
  });

  // 8. Opinii critice
  OPINII_CRITICE.forEach((op) => {
    hits.push({
      id: `opinie-${op.critic}`,
      section: 'opinii',
      sectionLabel: 'Opinii critice',
      title: `${op.critic} — ${op.workWithYear}`,
      snippet: `${op.summary} ${op.quote ?? ''}`,
    });
  });

  // 9. Relații de opoziție / simetrie
  OPOZITII_SIMETRII_CONTENT.oppositions.forEach((o, idx) => {
    hits.push({
      id: `opo-${idx}`,
      section: 'opozitii',
      sectionLabel: 'Relații de opoziție/simetrie',
      title: o.pair,
      snippet: `${o.quote} — ${o.explanation}`,
    });
  });
  OPOZITII_SIMETRII_CONTENT.symmetries.forEach((s, idx) => {
    hits.push({
      id: `sim-${idx}`,
      section: 'opozitii',
      sectionLabel: 'Relații de opoziție/simetrie',
      title: s.label,
      snippet: `${s.quote} — ${s.explanation}`,
    });
  });

  // 10. Elemente de recurență
  RECURENTA_CONTENT.items.forEach((r, idx) => {
    hits.push({
      id: `rec-${idx}`,
      section: 'recurenta',
      sectionLabel: 'Elemente de recurență',
      title: `${r.element} (${r.role})`,
      snippet: r.meaning,
    });
  });

  // 11. Concepția despre poezie + Etapele creației
  CONCEPTIA_POEZIE_CONTENT.paragraphs.forEach((p, idx) => {
    hits.push({
      id: `conc-${idx}`,
      section: 'conceptia',
      sectionLabel: 'Concepția despre poezie',
      title: 'Concepția despre poezie',
      snippet: p,
    });
  });
  CONCEPTIA_POEZIE_CONTENT.stages.forEach((st, idx) => {
    hits.push({
      id: `conc-st-${idx}`,
      section: 'conceptia',
      sectionLabel: 'Concepția despre poezie',
      title: `${st.name} (${st.years})`,
      snippet: `${st.description} Poezii: ${st.poems}`,
    });
  });
  CONCEPTIA_POEZIE_CONTENT.declarations.forEach((d, idx) => {
    hits.push({
      id: `conc-d-${idx}`,
      section: 'conceptia',
      sectionLabel: 'Concepția despre poezie',
      title: 'Declarația autorului',
      snippet: `${d.quote} — ${d.context}`,
    });
  });

  // 12. Concepte literare
  LITERARY_CONCEPTS.forEach((c) => {
    hits.push({
      id: `concept-${c.term}`,
      section: 'concepte',
      sectionLabel: 'Concepte literare',
      title: c.term,
      snippet: `${c.definition} ${c.application}`,
    });
  });

  // 13. Dicționar
  DICTIONARY_ENTRIES.forEach((d) => {
    hits.push({
      id: `dict-${d.term}`,
      section: 'dictionar',
      sectionLabel: 'Dicționar',
      title: `${d.term} (${d.category})`,
      snippet: `${d.definition} ${d.context ?? ''}`,
    });
  });

  // 14. Încheiere + Eseul structurat
  INCHEIERE_CONTENT.paragraphs.forEach((p, idx) => {
    hits.push({
      id: `inch-${idx}`,
      section: 'incheiere',
      sectionLabel: 'Încheiere',
      title: 'Încheiere',
      snippet: p,
    });
  });
  ESEU_STRUCTURE_SECTIONS.forEach((sec, idx) => {
    hits.push({
      id: `eseu-${idx}`,
      section: 'incheiere',
      sectionLabel: 'Încheiere · Eseul structurat',
      title: sec.part,
      snippet: sec.paragraphs.join(' '),
    });
  });

  cachedIndex = hits;
  return hits;
}

function normalizeRo(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ș/g, 's')
    .replace(/ț/g, 't')
    .replace(/ă/g, 'a')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i');
}

export function searchAppContent(rawQuery: string, maxResults = 14): SearchHit[] {
  const q = normalizeRo(rawQuery.trim());
  if (q.length < 2) return [];
  const index = getSearchIndex();

  const matches: Array<{ hit: SearchHit; score: number }> = [];
  for (const hit of index) {
    const titleNorm = normalizeRo(hit.title);
    const snippetNorm = normalizeRo(hit.snippet);
    const inTitle = titleNorm.includes(q);
    const inSnippet = snippetNorm.includes(q);
    if (!inTitle && !inSnippet) continue;
    matches.push({
      hit,
      score: inTitle ? 2 : 1,
    });
  }

  matches.sort((a, b) => b.score - a.score);
  return matches.slice(0, maxResults).map((m) => m.hit);
}
