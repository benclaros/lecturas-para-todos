export default function LoadingState({ mensaje = 'Cargando información de la biblioteca...' }) {
  return (
    <div className="rounded-2xl border border-tinta-100 bg-white/80 p-8 text-center shadow-libro" role="status">
      <p className="font-serif text-lg text-tinta-800">{mensaje}</p>
    </div>
  );
}
