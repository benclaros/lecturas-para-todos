export default function StatCard({ etiqueta, valor, detalle }) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-libro">
      <p className="text-sm uppercase tracking-[0.18em] text-tinta-700">{etiqueta}</p>
      <p className="mt-2 font-serif text-3xl text-tinta-900">{valor}</p>
      {detalle ? <p className="mt-1 text-sm text-tinta-700">{detalle}</p> : null}
    </article>
  );
}
