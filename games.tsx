import { useState } from "react";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import SlotsModal from "@/components/games/slots-modal";
import BlackjackModal from "@/components/games/blackjack-modal";
import RouletteModal from "@/components/games/roulette-modal";
import MinesModal from "@/components/games/mines-modal";
import CrashModal from "@/components/games/crash-modal";
import CoinflipModal from "@/components/games/coinflip-modal";
import PenaltyModal from "@/components/games/penalty-modal";

export default function Games() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const games = [
    {
      id: 'slots',
      name: 'Слоты',
      description: 'Классические игровые автоматы с большими выигрышами',
      icon: '🎰',
      minBet: '$10',
      maxWin: 'x10',
      popularity: 95,
      symbols: ['🍒', '🍋', '⭐'],
      color: 'from-red-500 to-yellow-500'
    },
    {
      id: 'blackjack',
      name: 'Блэкджек',
      description: 'Классическая карточная игра против дилера',
      icon: '🃏',
      minBet: '$50',
      maxWin: 'x2.5',
      popularity: 88,
      symbols: ['A♠', 'K♥', 'Q♣'],
      color: 'from-gray-700 to-red-600'
    },
    {
      id: 'roulette',
      name: 'Рулетка',
      description: 'Европейская рулетка с различными типами ставок',
      icon: '🎯',
      minBet: '$25',
      maxWin: 'x35',
      popularity: 82,
      symbols: ['🔴', '⚫', '🟢'],
      color: 'from-green-600 to-red-600'
    },
    {
      id: 'mines',
      name: 'Мины',
      description: 'Найди сокровища, избегая мин на игровом поле',
      icon: '💣',
      minBet: '$20',
      maxWin: 'x24',
      popularity: 91,
      symbols: ['💎', '💣', '⭐'],
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'crash',
      name: 'Самолетик',
      description: 'Следи за ростом множителя и вовремя забирай выигрыш',
      icon: '✈️',
      minBet: '$15',
      maxWin: 'x100',
      popularity: 93,
      symbols: ['🚀', '📈', '💰'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 'coinflip',
      name: 'Орел или Решка',
      description: 'Классическая игра на удачу с монетой',
      icon: '🪙',
      minBet: '$5',
      maxWin: 'x2',
      popularity: 85,
      symbols: ['🦅', '👑', '⚡'],
      color: 'from-yellow-500 to-amber-600'
    },
    {
      id: 'penalty',
      name: 'Пенальти',
      description: 'Забей гол вратарю и удвой свою ставку',
      icon: '⚽',
      minBet: '$30',
      maxWin: 'x2',
      popularity: 89,
      symbols: ['⚽', '🥅', '🏆'],
      color: 'from-green-500 to-blue-500'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 space-y-6 pb-20">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">🎮 Игры</h1>
          <p className="text-muted-foreground">Выберите свою любимую игру и начните выигрывать</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <div
              key={game.id}
              className="bg-card hover:bg-card/80 rounded-xl border border-border transition-all hover:border-primary cursor-pointer overflow-hidden group"
              onClick={() => setActiveModal(game.id)}
            >
              {/* Game Header */}
              <div className={`bg-gradient-to-r ${game.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{game.icon}</div>
                  <div className="text-right">
                    <div className="text-sm opacity-80">Популярность</div>
                    <div className="text-lg font-bold">{game.popularity}%</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{game.name}</h3>
                <p className="text-sm opacity-90">{game.description}</p>
              </div>

              {/* Game Content */}
              <div className="p-6">
                {/* Game Preview */}
                <div className="mb-6 flex justify-center space-x-2">
                  {game.symbols.map((symbol, index) => (
                    <div
                      key={index}
                      className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-xl group-hover:animate-pulse"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {symbol}
                    </div>
                  ))}
                </div>

                {/* Game Info */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Минимальная ставка</span>
                    <span className="font-semibold text-primary">{game.minBet}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Максимальный выигрыш</span>
                    <span className="font-semibold text-success">{game.maxWin}</span>
                  </div>
                  
                  {/* Popularity Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Популярность</span>
                      <span className="text-sm font-medium">{game.popularity}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${game.popularity}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Play Button */}
                <button className="w-full mt-6 bg-primary hover:bg-primary/80 text-primary-foreground font-semibold py-3 rounded-lg transition-colors group-hover:scale-105 transform duration-200">
                  <i className="fas fa-play mr-2"></i>
                  Играть сейчас
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Game Rules Section */}
        <section className="bg-card rounded-xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
            <i className="fas fa-info-circle mr-2"></i>
            Правила игр
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2">🎰 Слоты</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• 3 барабана с символами</li>
                <li>• Выигрыш за совпадения</li>
                <li>• Максимальный выигрыш x10</li>
                <li>• Мгновенный результат</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">🃏 Блэкджек</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Цель: набрать 21 очко</li>
                <li>• Не превышать 21</li>
                <li>• Блэкджек = выигрыш x2.5</li>
                <li>• Игра против дилера</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">🎯 Рулетка</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Ставки на числа 0-36</li>
                <li>• Ставки на цвета</li>
                <li>• Число: выигрыш x35</li>
                <li>• Цвет: выигрыш x2</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <BottomNavigation />

      {/* Modals */}
      {activeModal === 'slots' && <SlotsModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'blackjack' && <BlackjackModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'roulette' && <RouletteModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'mines' && <MinesModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'crash' && <CrashModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'coinflip' && <CoinflipModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'penalty' && <PenaltyModal onClose={() => setActiveModal(null)} />}
    </div>
  );
}
