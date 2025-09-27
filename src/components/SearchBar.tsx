import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  onSearch: (city: string) => void;
  loading?: boolean;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  loading = false,
  placeholder = "Enter city name..." 
}) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="relative glass rounded-2xl p-6 weather-card-shadow">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={placeholder}
              disabled={loading}
              className="pl-4 pr-4 py-3 text-lg bg-background/50 border-border/50 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
            />
          </div>
          <Button
            type="submit"
            disabled={loading || !city.trim()}
            size="lg"
            className="px-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </form>
  );
};