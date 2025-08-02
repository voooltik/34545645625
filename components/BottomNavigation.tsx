import { Route, Search, User, Gift, Users } from 'lucide-react';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'route', label: 'Маршрут', icon: Route },
    { id: 'places', label: 'Выбор места', icon: Search },
    { id: 'profile', label: 'Я', icon: User },
    { id: 'bonuses', label: 'Бонусы', icon: Gift },
    { id: 'local', label: 'Выбор жителей', icon: Users },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border/50 shadow-lg">
      <div className="flex justify-around items-center py-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`relative flex flex-col items-center p-2 rounded-2xl transition-all duration-300 ${
              activeTab === id
                ? 'text-primary scale-110'
                : 'text-muted-foreground hover:text-foreground hover:scale-105'
            }`}
          >
            {/* Active indicator */}
            {activeTab === id && (
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-primary rounded-full" />
            )}
            
            {/* Icon with background */}
            <div className={`relative p-2 rounded-xl transition-all duration-300 ${
              activeTab === id 
                ? 'bg-primary/10 shadow-lg shadow-primary/20' 
                : 'hover:bg-accent/50'
            }`}>
              <Icon className="h-5 w-5" />
            </div>
            
            <span className={`text-[11px] mt-1 transition-all duration-300 text-center ${
              activeTab === id ? 'font-semibold' : 'font-medium'
            }`}>
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}