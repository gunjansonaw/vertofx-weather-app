import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="w-full max-w-md mx-auto animate-fade-in">
      <Card className="glass weather-card-shadow border-0 border-destructive/20">
        <CardContent className="p-8 text-center">
          <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Oops!</h3>
          <p className="text-muted-foreground mb-4">{message}</p>
          {onRetry && (
            <Button
              onClick={onRetry}
              variant="outline"
              className="bg-background/50 hover:bg-background/70"
            >
              Try Again
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
};