import { cn } from "@/lib/utils";

type ResultItemProps = {
    label: string;
    value: string | number;
    className?: string;
};

export default function ResultItem({ label, value, className }: ResultItemProps) {
    return (
        <div className={cn("flex justify-between items-center text-sm", className)}>
            <span className="text-muted-foreground">{label}</span>
            <span className="font-medium">{value}</span>
        </div>
    );
}
