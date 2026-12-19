export default function EmptyState({ mensaje }) {
  return (
    <div className="rounded-2xl border border-dashed border-tinta-100 bg-white/70 p-8 text-center">
      <p className="text-tinta-800">{mensaje}</p>
    </div>
  );
}
