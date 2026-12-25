import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingComponent() {
  return (
    <div className="space-y-4">
      {/* Criando 3 itens falsos para o loading */}
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center space-x-4 p-4 border rounded-xl"
        >
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-62.5" />
            <Skeleton className="h-4 w-50" />
          </div>
        </div>
      ))}
    </div>
  );
}
