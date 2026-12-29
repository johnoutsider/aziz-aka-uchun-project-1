/** API dan kelgan oddiy matnni chiqaradi: abzaslar bo'sh qator bilan, sarlavhalar "## " bilan. */
export function Prose({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="prose">
      {blocks.map((b, i) => (b.startsWith("## ") ? <h3 key={i}>{b.slice(3)}</h3> : <p key={i}>{b}</p>))}
    </div>
  );
}
