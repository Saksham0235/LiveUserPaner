export default function SkeletonTable() {
    return (
      <div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-10 bg-gray-200 rounded animate-pulse mb-2"
          />
        ))}
      </div>
    );
  }