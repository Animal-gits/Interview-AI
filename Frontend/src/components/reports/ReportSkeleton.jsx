import { Card } from "../ui/Card"
import { Skeleton, SkeletonText } from "../ui/Skeleton"

export function ReportSkeleton() {
    return (
        <div role="status" aria-label="Loading report" className="space-y-6">
            <Skeleton className="h-4 w-28" />

            <Card className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                <Skeleton className="size-28 shrink-0 rounded-full" />
                <div className="flex-1 space-y-3">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-7 w-2/3" />
                    <Skeleton className="h-3 w-40" />
                    <div className="flex gap-2 pt-2">
                        <Skeleton className="h-6 w-28 rounded-full" />
                        <Skeleton className="h-6 w-28 rounded-full" />
                        <Skeleton className="h-6 w-24 rounded-full" />
                    </div>
                </div>
                <Skeleton className="h-11 w-full rounded-xl sm:w-52" />
            </Card>

            <Skeleton className="h-11 w-full rounded-xl sm:w-[560px]" />

            <div className="space-y-2.5">
                {Array.from({ length: 4 }, (_, i) => (
                    <Card key={i} className="p-5">
                        <div className="flex gap-4">
                            <Skeleton className="h-3 w-7" />
                            <SkeletonText lines={2} className="flex-1" />
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
