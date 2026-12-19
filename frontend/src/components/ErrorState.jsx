export default function ErrorState({ mensaje }) {
  return (
    <div className="rounded-2xl border border-cobre/30 bg-white p-8 text-center shadow-libro" role="alert">
      <p className="font-serif text-lg text-cobre">No fue posible cargar los datos</p>
      <p className="mt-2 text-tinta-800">{mensaje}</p>
    </div>
  );
}
