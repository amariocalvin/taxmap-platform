"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, X, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchInputProps {
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  isLoading?: boolean;
  className?: string;
  showClearButton?: boolean;
}

export function SearchInput({
  value: externalValue,
  onChange,
  onSearch,
  placeholder = "Search...",
  debounceMs = 300,
  isLoading = false,
  className,
  showClearButton = true,
}: SearchInputProps) {
  const [internalValue, setInternalValue] = useState(externalValue || "");
  const value = externalValue !== undefined ? externalValue : internalValue;

  const debouncedSearch = useCallback(
    (searchValue: string) => {
      const timeoutId = setTimeout(() => {
        onSearch?.(searchValue);
      }, debounceMs);
      return () => clearTimeout(timeoutId);
    },
    [onSearch, debounceMs]
  );

  useEffect(() => {
    if (externalValue !== undefined) {
      setInternalValue(externalValue);
    }
  }, [externalValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
    onChange?.(newValue);
    debouncedSearch(newValue);
  };

  const handleClear = () => {
    setInternalValue("");
    onChange?.("");
    onSearch?.("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSearch?.(value);
    }
    if (e.key === "Escape") {
      handleClear();
    }
  };

  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={cn("pl-9", showClearButton && value && "pr-16")}
      />
      <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
        {isLoading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
        {showClearButton && value && !isLoading && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={handleClear}
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>
    </div>
  );
}

interface GlobalSearchProps {
  onSelect?: (result: SearchResult) => void;
  className?: string;
}

export interface SearchResult {
  id: string;
  type: "taxpayer" | "payment" | "zone" | "center" | "user";
  title: string;
  subtitle?: string;
  href: string;
}

export function GlobalSearch({ onSelect, className }: GlobalSearchProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    setIsSearching(true);
    setIsOpen(true);

    // Simulate API search
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Mock results
    const mockResults: SearchResult[] = [
      {
        id: "1",
        type: "taxpayer",
        title: "John Doe",
        subtitle: "TIN-123456789",
        href: "/taxpayers/1",
      },
      {
        id: "2",
        type: "payment",
        title: "Payment #PAY-2024-001",
        subtitle: "150,000 FCFA",
        href: "/payments/1",
      },
      {
        id: "3",
        type: "zone",
        title: "Downtown District",
        subtitle: "Zone A",
        href: "/zones/1",
      },
    ].filter(
      (r) =>
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.subtitle?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setResults(mockResults);
    setIsSearching(false);
  };

  const handleSelect = (result: SearchResult) => {
    onSelect?.(result);
    setQuery("");
    setIsOpen(false);
  };

  const typeIcons = {
    taxpayer: "👤",
    payment: "💳",
    zone: "📍",
    center: "🏢",
    user: "👥",
  };

  return (
    <div className={cn("relative", className)}>
      <SearchInput
        value={query}
        onChange={setQuery}
        onSearch={handleSearch}
        placeholder="Search taxpayers, payments, zones..."
        isLoading={isSearching}
        className="w-full md:w-[300px]"
      />
      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 rounded-md border bg-popover p-1 shadow-lg">
          {results.length > 0 ? (
            <ul className="space-y-1">
              {results.map((result) => (
                <li key={result.id}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left transition-colors hover:bg-accent"
                    onClick={() => handleSelect(result)}
                  >
                    <span className="text-lg">{typeIcons[result.type]}</span>
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-medium">{result.title}</p>
                      {result.subtitle && (
                        <p className="truncate text-xs text-muted-foreground">{result.subtitle}</p>
                      )}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-4 text-center text-sm text-muted-foreground">
              {isSearching ? "Searching..." : "No results found"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
