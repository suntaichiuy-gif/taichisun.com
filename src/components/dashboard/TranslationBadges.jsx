// Estado de las traducciones (pt/fr/en) de un artículo, calculado en el servidor (src/lib/traducciones.js).
const NAMES = { pt: 'portugués', fr: 'francés', en: 'inglés' };
const STYLE = {
  'al-dia': 'bg-green-50 text-green-700 border-green-200',
  desactualizada: 'bg-amber-50 text-amber-800 border-amber-300',
  falta: 'bg-gray-50 text-gray-400 border-gray-200',
};
const ICON = { 'al-dia': '✓', desactualizada: '!', falta: '–' };
const TEXT = {
  'al-dia': (l) => `Traducción al ${NAMES[l]} publicada y al día.`,
  desactualizada: (l) => `Traducción al ${NAMES[l]} publicada, pero el texto en español cambió después de traducirla: sigue mostrando la versión anterior hasta que se vuelva a traducir.`,
  falta: (l) => `Sin traducción al ${NAMES[l]} publicada.`,
};

export const translatedLocales = (t) => Object.entries(t?.idiomas ?? {}).filter(([, v]) => v.estado !== 'falta').map(([l]) => l);
export const outdatedLocales = (t) => Object.entries(t?.idiomas ?? {}).filter(([, v]) => v.estado === 'desactualizada').map(([l]) => l);

export default function TranslationBadges({ translations }) {
  if (!translations?.idiomas) return null;
  return (
    <div className="flex items-center gap-1" aria-label="Traducciones">
      {Object.entries(translations.idiomas).map(([l, v]) => {
        const label = `${l.toUpperCase()} ${ICON[v.estado]}`;
        const cls = `inline-flex items-center px-1.5 py-0.5 border rounded text-[11px] font-semibold tracking-wide ${STYLE[v.estado]}`;
        return v.path
          ? <a key={l} href={v.path} target="_blank" rel="noopener" title={TEXT[v.estado](l)} className={`${cls} hover:underline`}>{label}</a>
          : <span key={l} title={TEXT[v.estado](l)} className={cls}>{label}</span>;
      })}
    </div>
  );
}

/** Aviso para el editor y el borrado. */
export function TranslationNotice({ translations, action = 'edit' }) {
  const done = translatedLocales(translations);
  if (!done.length) return null;
  const list = done.map((l) => NAMES[l]).join(', ').replace(/, ([^,]*)$/, ' y $1');
  const outdated = outdatedLocales(translations);
  if (action === 'delete') {
    return (
      <div className="mb-6 p-3 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-sm">
        Este artículo tiene traducción publicada en <strong>{list}</strong>. Esas páginas siguen en el sitio hasta la
        próxima exportación de traducciones (quien mantiene las traducciones tiene que retirarlas), y mientras tanto su
        enlace «versión en español» va a dar error.
      </div>
    );
  }
  return (
    <div className="mb-4 p-3 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-sm">
      Este artículo está traducido al <strong>{list}</strong>.{' '}
      {outdated.length
        ? <>La traducción al {outdated.map((l) => NAMES[l]).join(' y ')} ya está desactualizada. </>
        : null}
      Si cambiás el texto, las traducciones siguen mostrando la versión anterior hasta que se vuelvan a traducir y
      aprobar. Corregir solo el formato (negritas, listas, títulos de sección) no las desactualiza. El título y la
      descripción no se controlan: si los cambiás, avisá a quien mantiene las traducciones.
    </div>
  );
}
