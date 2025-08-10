import { useState } from "react";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { usePlayer } from "@/hooks/use-player";
import { useQuery } from "@tanstack/react-query";

export default function History() {
  const { player } = usePlayer();
  const [activeTab, setActiveTab] = useState<'games' | 'transactions'>('games');

  const { data: gameHistory = [] } = useQuery({
    queryKey: ["/api/history", player?.id],
    enabled: !!player?.id,
  });

  const { data: transactions = [] } = useQuery({
    queryKey: ["/api/transactions", player?.id],
    enabled: !!player?.id,
  });

  const { data: withdrawals = [] } = useQuery({
    queryKey: ["/api/withdrawals", player?.id],
    enabled: !!player?.id,
  });

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

  const allTransactions = [
    ...transactions.map((t: any) => ({ ...t, type: 'transaction' })),
    ...withdrawals.map((w: any) => ({ ...w, type: 'withdrawal' }))
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const gameStats = {
    totalGames: gameHistory.length,
    wins: gameHistory.filter((game: any) => (game.winAmount || 0) > 0).length,
    totalWinnings: gameHistory.reduce((sum: number, game: any) => sum + (game.winAmount || 0), 0),
    totalBets: gameHistory.reduce((sum: number, game: any) => sum + (game.betAmount || 0), 0)
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 space-y-6 pb-20">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-primary mb-2">📊 История</h1>
          <p className="text-muted-foreground">Полная история ваших игр и транзакций</p>
        </div>

        {/* Stats Overview */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-lg p-4 border border-border text-center">
            <div className="text-xl font-bold text-primary">{gameStats.totalGames}</div>
            <div className="text-xs text-muted-foreground">Всего игр</div>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border text-center">
            <div className="text-xl font-bold text-success">{gameStats.wins}</div>
            <div className="text-xs text-muted-foreground">Выигрышей</div>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border text-center">
            <div className="text-xl font-bold text-accent">{gameStats.totalWinnings.toLocaleString()}₽</div>
            <div className="text-xs text-muted-foreground">Выиграно</div>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border text-center">
            <div className="text-xl font-bold text-foreground">{gameStats.totalBets.toLocaleString()}₽</div>
            <div className="text-xs text-muted-foreground">Поставлено</div>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="flex bg-secondary rounded-lg p-1">
          <button
            onClick={() => setActiveTab('games')}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'games' 
                ? 'bg-primary text-primary-foreground' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <i className="fas fa-gamepad mr-2"></i>
            Игры
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'transactions' 
                ? 'bg-primary text-primary-foreground' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <i className="fas fa-exchange-alt mr-2"></i>
            Транзакции
          </button>
        </div>

        {/* Content */}
        {activeTab === 'games' ? (
          <section>
            <div className="space-y-3">
              {gameHistory.length > 0 ? (
                gameHistory.map((game: any) => (
                  <div key={game.id} className="bg-card rounded-lg p-4 border border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                          <span className="text-xl">{getGameIcon(game.gameType)}</span>
                        </div>
                        <div>
                          <div className="font-medium text-primary">{getGameName(game.gameType)}</div>
                          <div className="text-sm text-muted-foreground">{formatDate(game.createdAt)}</div>
                          {game.gameData && (
                            <div className="text-xs text-muted-foreground mt-1">
                              {game.gameType === 'slots' && 'Символы: ' + JSON.parse(game.gameData).reels?.join(' ')}
                              {game.gameType === 'blackjack' && 'Счет: ' + JSON.parse(game.gameData).playerScore}
                              {game.gameType === 'roulette' && 'Число: ' + JSON.parse(game.gameData).winningNumber}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground mb-1">Ставка: {game.betAmount}₽</div>
                        <div className={`font-bold text-lg ${game.winAmount > 0 ? 'text-success' : 'text-destructive'}`}>
                          {game.winAmount > 0 ? '+' : ''}{game.winAmount}₽
                        </div>
                        {game.winAmount > game.betAmount && (
                          <div className="text-xs text-accent">
                            Множитель: x{(game.winAmount / game.betAmount).toFixed(1)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-card rounded-lg p-8 border border-border text-center">
                  <div className="text-4xl mb-4">🎮</div>
                  <h4 className="font-semibold text-foreground mb-2">Нет игр</h4>
                  <p className="text-sm text-muted-foreground">Начните играть, чтобы увидеть свою историю игр</p>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section>
            <div className="space-y-3">
              {allTransactions.length > 0 ? (
                allTransactions.map((transaction: any) => (
                  <div key={transaction.id} className="bg-card rounded-lg p-4 border border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                          <i className={`fas ${
                            transaction.type === 'withdrawal' ? 'fa-arrow-up text-destructive' : 
                            transaction.transactionType === 'deposit' ? 'fa-arrow-down text-success' : 
                            'fa-exchange-alt text-accent'
                          }`}></i>
                        </div>
                        <div>
                          <div className="font-medium text-primary">
                            {transaction.type === 'withdrawal' ? 'Вывод средств' : 
                             transaction.transactionType === 'deposit' ? 'Пополнение баланса' : 'Операция'}
                          </div>
                          <div className="text-sm text-muted-foreground">{formatDate(transaction.createdAt)}</div>
                          {transaction.cryptoCurrency && (
                            <div className="text-xs text-accent">{transaction.cryptoCurrency}</div>
                          )}
                          {transaction.walletAddress && (
                            <div className="text-xs text-muted-foreground">
                              {transaction.walletAddress.slice(0, 8)}...{transaction.walletAddress.slice(-6)}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-bold text-lg ${
                          transaction.type === 'withdrawal' || transaction.transactionType === 'withdrawal' ? 'text-destructive' : 'text-success'
                        }`}>
                          {transaction.type === 'withdrawal' || transaction.transactionType === 'withdrawal' ? '-' : '+'}
                          {transaction.amount?.toLocaleString()}₽
                        </div>
                        <div className={`text-xs px-2 py-1 rounded ${
                          transaction.status === 'completed' ? 'bg-success/20 text-success' :
                          transaction.status === 'pending' ? 'bg-accent/20 text-accent' :
                          'bg-destructive/20 text-destructive'
                        }`}>
                          {transaction.status === 'completed' ? 'Завершено' :
                           transaction.status === 'pending' ? 'В обработке' :
                           transaction.status === 'failed' ? 'Ошибка' :
                           transaction.status === 'rejected' ? 'Отклонено' : transaction.status}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-card rounded-lg p-8 border border-border text-center">
                  <div className="text-4xl mb-4">💳</div>
                  <h4 className="font-semibold text-foreground mb-2">Нет транзакций</h4>
                  <p className="text-sm text-muted-foreground">Ваши пополнения и выводы будут отображаться здесь</p>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
}
