import { CircleAlert, RotateCw } from 'lucide-react';
import type { JSX } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/shared/components/ui/alert';
import { Button } from '@/shared/components/ui/button';
import type { ErrorStateProps } from './ErrorState.types';

export function ErrorState({
  title = 'Algo deu errado',
  message,
  onRetry,
}: ErrorStateProps): JSX.Element {
  return (
    <div className="bg-card shadow-card flex flex-col items-center gap-4 rounded-2xl p-6 text-center">
      <Alert variant="destructive" className="border-0 bg-transparent p-0 text-left">
        <CircleAlert aria-hidden="true" />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
      <Button type="button" onClick={onRetry} className="min-h-11 w-full rounded-full sm:w-auto">
        <RotateCw aria-hidden="true" />
        Tentar de novo
      </Button>
    </div>
  );
}
