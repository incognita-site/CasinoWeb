import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { usePlayer } from "@/hooks/use-player";
import { useTelegram } from "@/hooks/use-telegram";
import { useQuery } from "@tanstack/react-query";

export default function Profile() {
  const { player } = usePlayer();
  const { tg, user } = useTelegram();

  const { data: gameHistory = [] } = useQuery({
    queryKey: ["/api/history", player?.id],
    enabled: !!player?.id,
  });

  const { data: transactions = [] } = useQuery({
    queryKey: ["/api/transactions", player?.id],
    enabled: !!player?.id,
  });

  const stats = {
    totalGames: gameHistory.length,
    wins: gameHistory.filter((game: any) => (game.winAmount || 0) > 0).length,
    totalWinnings: gameHistory.reduce((sum: number, game: any) => sum + (game.winAmount || 0), 0),
    totalBets: gameHistory.reduce((sum: number, game: any) => sum + (game.betAmount || 0), 0),
    winRate: gameHistory.length > 0 ? Math.round((gameHistory.filter((game: any) => (game.winAmount || 0) > 0).length / gameHistory.length) * 100) : 0,
    netProfit: gameHistory.reduce((sum: number, game: any) => sum + ((game.winAmount || 0) - (game.betAmount || 0)), 0)
  };

  const memberSince = player?.createdAt ? new Date(player.createdAt).toLocaleDateString('ru-RU', {
    month: 'long',
    year: 'numeric'
  }) : '';

  const achievements = [
    {
      id: 'first_game',
      name: 'Первая игра',
      description: 'Сыграли свою первую игру',
      icon: '🎮',
      unlocked: stats.totalGames > 0
    },
    {
      id: 'lucky_seven',
      name: 'Счастливая семерка',
      description: 'Выиграли 7 игр',
      icon: '🍀',
      unlocked: stats.wins >= 7
    },
    {
      id: 'high_roller',
      name: 'Крупная игра',
      description: 'Поставили больше 1000₽ за раз',
      icon: '💎',
      unlocked: gameHistory.some((game: any) => (game.betAmount || 0) >= 1000)
    },
    {
      id: 'jackpot',
      name: 'Джекпот',
      description: 'Выиграли больше 5000₽ за раз',
      icon: '🎰',
      unlocked: gameHistory.some((game: any) => (game.winAmount || 0) >= 5000)
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 space-y-6 pb-20">
        {/* Profile Header */}
        <section className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-xl p-6 border border-primary/30">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-primary-foreground">
              {(player?.firstName || player?.username || 'У')[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">
                {player?.firstName || player?.username || 'Игрок'}
                {player?.lastName && ` ${player.lastName}`}
              </h1>
              <p className="text-sm text-muted-foreground">
                @{player?.username || 'goldenpalace_user'}
              </p>
              <p className="text-xs text-accent">
                Участник с {memberSince}
              </p>
            </div>
          </div>
        </section>

        {/* Game Statistics */}
        <section>
          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
            <i className="fas fa-chart-bar mr-2"></i>
            Игровая статистика
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">{stats.totalGames}</div>
              <div className="text-xs text-muted-foreground">Всего игр</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-success">{stats.wins}</div>
              <div className="text-xs text-muted-foreground">Выигрышей</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-accent">{stats.winRate}%</div>
              <div className="text-xs text-muted-foreground">Процент побед</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-foreground">{stats.totalBets.toLocaleString()}₽</div>
              <div className="text-xs text-muted-foreground">Всего поставлено</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className="text-2xl font-bold text-success">{stats.totalWinnings.toLocaleString()}₽</div>
              <div className="text-xs text-muted-foreground">Всего выиграно</div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border text-center">
              <div className={`text-2xl font-bold ${stats.netProfit >= 0 ? 'text-success' : 'text-destructive'}`}>
                {stats.netProfit >= 0 ? '+' : ''}{stats.netProfit.toLocaleString()}₽
              </div>
              <div className="text-xs text-muted-foreground">Прибыль/Убыток</div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section>
          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
            <i className="fas fa-trophy mr-2"></i>
            Достижения
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`bg-card rounded-lg p-4 border transition-colors ${
                  achievement.unlocked 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border opacity-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`text-3xl ${achievement.unlocked ? 'filter-none' : 'grayscale'}`}>
                    {achievement.icon}
                  </div>
                  <div>
                    <h4 className={`font-semibold ${achievement.unlocked ? 'text-primary' : 'text-muted-foreground'}`}>
                      {achievement.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    {achievement.unlocked && (
                      <div className="text-xs text-success mt-1">✓ Разблокировано</div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Game Preferences */}
        <section>
          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
            <i className="fas fa-gamepad mr-2"></i>
            Игровые предпочтения
          </h3>
          
          <div className="bg-card rounded-lg p-6 border border-border">
            {gameHistory.length > 0 ? (
              <div className="space-y-4">
                {Object.entries(
                  gameHistory.reduce((acc: any, game: any) => {
                    acc[game.gameType] = (acc[game.gameType] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([gameType, count]: [string, any]) => {
                  const percentage = Math.round((count / gameHistory.length) * 100);
                  const gameName = gameType === 'slots' ? 'Слоты' : 
                                  gameType === 'blackjack' ? 'Блэкджек' : 
                                  gameType === 'roulette' ? 'Рулетка' : gameType;
                  
                  return (
                    <div key={gameType} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{gameName}</span>
                        <span className="text-sm text-muted-foreground">{count} игр ({percentage}%)</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="text-2xl mb-2">🎮</div>
                <p className="text-muted-foreground">Начните играть, чтобы увидеть ваши предпочтения</p>
              </div>
            )}
          </div>
        </section>

        {/* Settings */}
        <section>
          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
            <i className="fas fa-cog mr-2"></i>
            Настройки
          </h3>
          
          <div className="space-y-3">
            <div className="bg-card rounded-lg p-4 border border-border flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <i className="fas fa-bell text-accent"></i>
                <div>
                  <div className="font-medium">Уведомления</div>
                  <div className="text-sm text-muted-foreground">Получать уведомления о выигрышах</div>
                </div>
              </div>
              <div className="w-10 h-6 bg-primary rounded-full relative">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-transform"></div>
              </div>
            </div>
            
            <div className="bg-card rounded-lg p-4 border border-border flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <i className="fas fa-shield-alt text-success"></i>
                <div>
                  <div className="font-medium">Безопасность</div>
                  <div className="text-sm text-muted-foreground">Двухфакторная аутентификация</div>
                </div>
              </div>
              <i className="fas fa-chevron-right text-muted-foreground"></i>
            </div>
            
            <div className="bg-card rounded-lg p-4 border border-border flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <i className="fas fa-question-circle text-accent"></i>
                <div>
                  <div className="font-medium">Поддержка</div>
                  <div className="text-sm text-muted-foreground">Связаться с техподдержкой</div>
                </div>
              </div>
              <i className="fas fa-chevron-right text-muted-foreground"></i>
            </div>
          </div>
        </section>

        {/* Account Info */}
        <section className="bg-card rounded-xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
            <i className="fas fa-info-circle mr-2"></i>
            Информация об аккаунте
          </h3>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Telegram ID:</span>
              <span className="font-mono">{player?.telegramId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Дата регистрации:</span>
              <span>{player?.createdAt ? new Date(player.createdAt).toLocaleDateString('ru-RU') : 'Неизвестно'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Версия приложения:</span>
              <span>1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Платформа:</span>
              <span>Telegram Web App</span>
            </div>
          </div>
        </section>
      </main>

      <BottomNavigation />
    </div>
  );
}
