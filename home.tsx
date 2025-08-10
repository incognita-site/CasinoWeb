import { useState } from "react";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import SlotsModal from "@/components/games/slots-modal";
import BlackjackModal from "@/components/games/blackjack-modal";
import RouletteModal from "@/components/games/roulette-modal";
import DepositModal from "@/components/wallet/deposit-modal";
import WithdrawModal from "@/components/wallet/withdraw-modal";
import { usePlayer } from "@/hooks/use-player";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { player } = usePlayer();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const { data: gameHistory = [] } = useQuery({
    queryKey: ["/api/history", player?.id],
    enabled: !!player?.id,
  });

  const recentGames = gameHistory.slice(0, 2);

  const stats = {
    gamesPlayed: gameHistory.length,
    totalWinnings: gameHistory.reduce((sum: number, game: any) => sum + (game.winAmount || 0), 0),
    wins: gameHistory.filter((game: any) => (game.winAmount || 0) > 0).length,
    winRate: gameHistory.length > 0 ? Math.round((gameHistory.filter((game: any) => (game.winAmount || 0) > 0).length / gameHistory.length) * 100) : 0
  };

  const formatTimeAgo = (date: string) => {
    const now = new Date();
    const gameDate = new Date(date);
    const diffMs = now.getTime() - gameDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "только что";
    if (diffMins < 60) return `${diffMins} минут назад`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} часов назад`;
    return `${Math.floor(diffMins / 1440)} дней назад`;
  };

  const getGameIcon = (gameType: string) => {
    switch (gameType) {
      case 'slots': return '🍒';
      case 'blackjack': return '🃏';
      case 'roulette': return '🎯';
      default: return '🎮';
    }
  };

  const getGameName = (gameType: string) => {
    switch (gameType) {
      case 'slots': return 'Слоты';
      case 'blackjack': return 'Блэкджек';
      case 'roulette': return 'Рулетка';
      default: return 'Игра';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 space-y-6 pb-20">
        {/* Welcome Section */}
        <section className="bg-gradient-to-r from-secondary via-muted to-secondary rounded-xl p-6 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-primary mb-1">
                Добро пожаловать{player?.firstName ? `, ${player.firstName}` : ''}!
              </h2>
              <p className="text-muted-foreground">Выберите игру и начните выигрывать</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary animate-pulse-gold">🎰</div>
              <p className="text-xs text-muted-foreground">Удачи!</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setActiveModal('deposit')}
            className="bg-success hover:bg-success/80 text-success-foreground rounded-xl p-4 transition-colors"
          >
            <div className="flex items-center justify-center space-x-2">
              <i className="fas fa-plus"></i>
              <span className="font-medium">Пополнить</span>
            </div>
          </button>
          <button 
            onClick={() => setActiveModal('withdraw')}
            className="bg-muted hover:bg-muted/80 text-foreground rounded-xl p-4 transition-colors"
          >
            <div className="flex items-center justify-center space-x-2">
              <i className="fas fa-arrow-up"></i>
              <span className="font-medium">Вывести</span>
            </div>
          </button>
        </section>

        {/* Games Section */}
        <section>
          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
            <i className="fas fa-gamepad mr-2"></i>
            Игры
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Slots */}
            <div 
              className="bg-card hover:bg-card/80 rounded-xl p-6 border border-border transition-all hover:border-primary cursor-pointer"
              onClick={() => setActiveModal('slots')}
            >
              <div className="text-center">
                <div className="mb-4 flex justify-center space-x-2">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-2xl">🍒</div>
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-2xl">🍋</div>
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-2xl">⭐</div>
                </div>
                <h4 className="font-semibold text-primary mb-2">Слоты</h4>
                <p className="text-sm text-muted-foreground mb-4">Классические игровые автоматы с большими выигрышами</p>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Мин. ставка: 10₽</span>
                  <span>Макс. выигрыш: x10</span>
                </div>
              </div>
            </div>

            {/* Blackjack */}
            <div 
              className="bg-card hover:bg-card/80 rounded-xl p-6 border border-border transition-all hover:border-primary cursor-pointer"
              onClick={() => setActiveModal('blackjack')}
            >
              <div className="text-center">
                <div className="mb-4 flex justify-center space-x-1">
                  <div className="w-8 h-12 bg-white rounded border text-black flex items-center justify-center text-sm font-bold">A♠</div>
                  <div className="w-8 h-12 bg-white rounded border text-red-600 flex items-center justify-center text-sm font-bold">K♥</div>
                  <div className="w-8 h-12 bg-secondary rounded border text-foreground flex items-center justify-center text-xs">?</div>
                </div>
                <h4 className="font-semibold text-primary mb-2">Блэкджек</h4>
                <p className="text-sm text-muted-foreground mb-4">Классическая карточная игра против дилера</p>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Мин. ставка: 50₽</span>
                  <span>Блэкджек: x2.5</span>
                </div>
              </div>
            </div>

            {/* Roulette */}
            <div 
              className="bg-card hover:bg-card/80 rounded-xl p-6 border border-border transition-all hover:border-primary cursor-pointer"
              onClick={() => setActiveModal('roulette')}
            >
              <div className="text-center">
                <div className="mb-4 flex justify-center">
                  <div className="w-16 h-16 border-4 border-primary rounded-full flex items-center justify-center bg-gradient-to-r from-red-600 via-green-600 to-black">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                <h4 className="font-semibold text-primary mb-2">Рулетка</h4>
                <p className="text-sm text-muted-foreground mb-4">Европейская рулетка с различными типами ставок</p>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Мин. ставка: 25₽</span>
                  <span>Макс. выигрыш: x35</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section>
          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
            <i className="fas fa-chart-line mr-2"></i>
            Статистика
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-success">{stats.gamesPlayed}</div>
              <div className="text-xs text-muted-foreground">Игр сыграно</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">{stats.totalWinnings.toLocaleString()}₽</div>
              <div className="text-xs text-muted-foreground">Общий выигрыш</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-accent">{stats.wins}</div>
              <div className="text-xs text-muted-foreground">Выигрышных</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-foreground">{stats.winRate}%</div>
              <div className="text-xs text-muted-foreground">Процент побед</div>
            </div>
          </div>
        </section>

        {/* Recent Games Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-primary flex items-center">
              <i className="fas fa-history mr-2"></i>
              Последние игры
            </h3>
            <button className="text-primary hover:text-primary/80 text-sm">
              Показать все
            </button>
          </div>
          
          <div className="space-y-3">
            {recentGames.length > 0 ? (
              recentGames.map((game: any) => (
                <div key={game.id} className="bg-card rounded-lg p-4 border border-border flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                      <span className="text-lg">{getGameIcon(game.gameType)}</span>
                    </div>
                    <div>
                      <div className="font-medium">{getGameName(game.gameType)}</div>
                      <div className="text-xs text-muted-foreground">{formatTimeAgo(game.createdAt)}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-semibold ${game.winAmount > 0 ? 'text-success' : 'text-destructive'}`}>
                      {game.winAmount > 0 ? '+' : ''}{game.winAmount}₽
                    </div>
                    <div className="text-xs text-muted-foreground">Ставка: {game.betAmount}₽</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-card rounded-lg p-8 border border-border text-center">
                <div className="text-4xl mb-4">🎮</div>
                <h4 className="font-semibold text-foreground mb-2">Нет игр</h4>
                <p className="text-sm text-muted-foreground">Начните играть, чтобы увидеть свою историю</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <BottomNavigation />

      {/* Modals */}
      {activeModal === 'slots' && <SlotsModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'blackjack' && <BlackjackModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'roulette' && <RouletteModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'deposit' && <DepositModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'withdraw' && <WithdrawModal onClose={() => setActiveModal(null)} />}
    </div>
  );
}
