import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="w-full max-w-md mx-auto animate-fade-in">
      <Card className="glass weather-card-shadow border-0">
        <CardContent className="p-8 text-center">
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-muted rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-lg text-muted-foreground">Fetching weather data...</p>
        </CardContent>
      </Card>
    </div>
  );
};