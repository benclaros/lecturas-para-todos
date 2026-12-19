export default function FuenteBadge({ protocolo }) {
  const esGraphql = protocolo === 'GraphQL';
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
        esGraphql ? 'bg-cobre/15 text-cobre' : 'bg-tinta-700/10 text-tinta-800'
      }`}
    >
      Fuente: {protocolo}
    </span>
  );
}
