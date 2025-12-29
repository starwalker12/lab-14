import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type ResultDisplayProps = {
  data: string;
};

export default function ResultDisplay({ data }: ResultDisplayProps) {
  return (
    <div>
        <h3 className="text-lg font-semibold mb-2">Raw Response</h3>
        <Card className="bg-muted/50 dark:bg-muted/20">
            <CardContent className="p-4">
                <pre className="text-sm whitespace-pre-wrap break-all">
                    <code>{data}</code>
                </pre>
            </CardContent>
        </Card>
    </div>
  );
}
