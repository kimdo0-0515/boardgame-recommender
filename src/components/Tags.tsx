export default function Tags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return <div className="flex flex-wrap gap-1.5">{tags.map(tag => <span key={tag} className="max-w-full break-words rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-primary-dark">#{tag}</span>)}</div>;
}
