import { useState, useEffect, useCallback } from "react";
import CoinFlip from "@/components/CoinFlip";
import ResultDisplay from "@/components/ResultDisplay";
import StatsCard from "@/components/StatsCard";
import ShareButtons from "@/components/ShareButtons";
import VisitorCount from "@/components/VisitorCount";

interface Stats {
  total: number;
  heads: number;
  tails: number;
}

const STORAGE_KEY = "coinStatsKR";

const Index = () => {
  const [result, setResult] = useState<"heads" | "tails" | null>(null);
  const [stats, setStats] = useState<Stats>({ total: 0, heads: 0, tails: 0 });

  // Load stats from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setStats(JSON.parse(saved));
      } catch {
        // Invalid JSON, use defaults
      }
    }
  }, []);

  // Save stats to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  }, [stats]);

  const handleFlip = useCallback((flipResult: "heads" | "tails") => {
    setResult(flipResult);
    setStats(prev => ({
      total: prev.total + 1,
      heads: flipResult === "heads" ? prev.heads + 1 : prev.heads,
      tails: flipResult === "tails" ? prev.tails + 1 : prev.tails,
    }));
  }, []);

  const resetStats = () => {
    setStats({ total: 0, heads: 0, tails: 0 });
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b-2 border-primary/30 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-center gap-3">
          <span className="text-3xl">🪙</span>
          <h1 className="text-xl md:text-2xl font-bold text-foreground">
            코인플립 시뮬레이터
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <section className="text-center mb-10 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-3">
            온라인으로 코인을 던져보세요!
          </h2>
          <p className="text-lg text-muted-foreground">
            클릭 한 번으로 앞면 또는 뒷면을 확인하세요.
          </p>
        </section>

        {/* Coin Section */}
        <section className="flex flex-col items-center gap-8 mb-10">
          <CoinFlip onFlip={handleFlip} />
          <ResultDisplay result={result} />
        </section>

        {/* Stats Section */}
        <section className="max-w-md mx-auto mb-8">
          <StatsCard total={stats.total} heads={stats.heads} tails={stats.tails} />
          {stats.total > 0 && (
            <button
              onClick={resetStats}
              className="mt-4 w-full py-2 text-sm text-muted-foreground hover:text-foreground
                bg-secondary/50 rounded-lg transition-colors"
            >
              통계 초기화
            </button>
          )}
        </section>

        {/* Visitor Count */}
        <section className="mb-8">
          <VisitorCount />
        </section>

        {/* Share Buttons */}
        <section className="mb-12">
          <h3 className="text-center text-muted-foreground mb-4">친구에게 공유하기</h3>
          <ShareButtons />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-primary/10 bg-card/30 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 코인플립 시뮬레이터. All rights reserved.
          </p>
          <div className="mt-3 flex justify-center gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">개인정보처리방침</a>
            <span>|</span>
            <a href="#" className="hover:text-primary transition-colors">이용약관</a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground/70">
            💡 홈 화면에 추가하여 앱처럼 실행할 수 있습니다.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
