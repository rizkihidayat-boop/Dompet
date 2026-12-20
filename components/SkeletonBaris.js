export default function SkeletonBaris({ jumlah = 5 }) {
  return (
    <ul className="animate-pulse divide-y divide-white/70 rounded-2xl bg-white/70 px-3" aria-hidden="true">
      {Array.from({ length: jumlah }, (_, i) => (
        <li key={i} className="flex items-center gap-3 py-2">
          <span className="h-11 w-11 shrink-0 rounded-xl bg-gray-200" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/2 rounded bg-gray-200" />
            <div className="h-3 w-3/4 rounded bg-gray-200" />
          </div>
          <div className="h-4 w-16 rounded bg-gray-200" />
        </li>
      ))}
    </ul>
  );
}