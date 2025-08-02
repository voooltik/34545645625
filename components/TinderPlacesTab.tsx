import { useState, useRef } from 'react';
import { Heart, X, MapPin, Star, Clock, Navigation } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Header } from './Header';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { useGeolocation, buildRouteWithYandex } from './LocationService';

interface Place {
  id: number;
  name: string;
  category: string;
  rating: number;
  distance: string;
  openUntil: string;
  images: string[];
  description: string;
  tags: string[];
  coordinates: [number, number];
}

interface PlaceData {
  id: number;
  name: string;
  category: string;
  image: string;
  coordinates: [number, number];
  distance: string;
  duration: string;
  description: string;
  rating: number;
  workingHours: string;
  tags: string[];
}

interface TinderPlacesTabProps {
  isDark: boolean;
  onThemeToggle: () => void;
  places?: PlaceData[];
}

export function TinderPlacesTab({ isDark, onThemeToggle, places: externalPlaces = [] }: TinderPlacesTabProps) {
  const { location } = useGeolocation();
  const cardRef = useRef<HTMLDivElement>(null);
  
  const categories = [
    { id: 'all', name: 'Все', emoji: '🗺' },
    { id: 'temples', name: 'Храмы', emoji: '⛪' },
    { id: 'museums', name: 'Музеи', emoji: '🖼' },
    { id: 'parks', name: 'Парки', emoji: '🌳' },
    { id: 'restaurants', name: 'Рестораны', emoji: '🍽' },
    { id: 'theaters', name: 'Театры', emoji: '🎭' },
  ];

  // Маппинг категорий для конвертации
  const categoryMapping: Record<string, string> = {
    'Храмы': 'temples',
    'Музеи': 'museums', 
    'Парки': 'parks',
    'Рестораны': 'restaurants',
    'Культура': 'theaters',
    'Развлечения': 'parks'
  };

  // Конвертируем внешние данные в нужный формат
  const convertedPlaces: Place[] = externalPlaces.map(place => ({
    id: place.id,
    name: place.name,
    category: categoryMapping[place.category] || 'museums',
    rating: place.rating,
    distance: place.distance,
    openUntil: place.workingHours.split('-')[1]?.trim() || '18:00',
    coordinates: place.coordinates,
    images: [place.image],
    description: place.description,
    tags: place.tags
  }));

  const allPlaces: Place[] = convertedPlaces.length > 0 ? convertedPlaces : [
    {
      id: 1,
      name: 'Спасо-Преображенский монастырь',
      category: 'temples',
      rating: 4.8,
      distance: '0.5 км',
      openUntil: '18:00',
      coordinates: [57.6206, 39.8814],
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1520637836862-4d197d17c18a?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop'
      ],
      description: 'Древнейший храм Ярославля, основан в XII веке. Сердце исторического центра города с уникальной архитектурой.',
      tags: ['История', 'Архитектура', 'Духовность']
    },
    {
      id: 2,
      name: 'Музей истории города',
      category: 'museums',
      rating: 4.6,
      distance: '1.2 км',
      openUntil: '17:00',
      coordinates: [57.6242, 39.8886],
      images: [
        'https://images.unsplash.com/photo-1565874089346-8d79a2a3def9?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=400&h=600&fit=crop'
      ],
      description: 'Интерактивная экспозиция об истории Ярославля от основания до наших дней. Современные технологии и артефакты.',
      tags: ['Культура', 'Образование', 'История']
    },
    {
      id: 3,
      name: 'Волжская набережная',
      category: 'parks',
      rating: 4.9,
      distance: '0.8 км',
      openUntil: 'Круглосуточно',
      coordinates: [57.6194, 39.8897],
      images: [
        'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop'
      ],
      description: 'Живописная прогулочная зона вдоль Волги с панорамными видами.',
      tags: ['Природа', 'Прогулки', 'Фотосессии']
    },
    {
      id: 4,
      name: 'Ресторан "Подворье"',
      category: 'restaurants',
      rating: 4.4,
      distance: '1.5 км',
      openUntil: '23:00',
      coordinates: [57.6256, 39.8923],
      images: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=600&fit=crop'
      ],
      description: 'Традиционная русская кухня в уютной атмосфере старинного подворья.',
      tags: ['Еда', 'Традиции', 'Уют']
    },
    {
      id: 5,
      name: 'Театр им. Фёдора Волкова',
      category: 'theaters',
      rating: 4.7,
      distance: '1.3 км',
      openUntil: '19:00',
      coordinates: [57.6289, 39.8845],
      images: [
        'https://images.unsplash.com/photo-1507924538820-ede94a04019d?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1503095396549-807759245b35?w=400&h=600&fit=crop'
      ],
      description: 'Первый русский профессиональный театр, основанный в 1750 году.',
      tags: ['Искусство', 'Театр', 'История']
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedPlaces, setLikedPlaces] = useState<number[]>([]);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const filteredPlaces = selectedCategory === 'all' 
    ? allPlaces 
    : allPlaces.filter(place => place.category === selectedCategory);

  const currentPlace = filteredPlaces[currentIndex];

  const nextCard = () => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setSwipeDirection(null);
    setDragOffset(0);
    
    setTimeout(() => {
      if (currentIndex < filteredPlaces.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setCurrentIndex(0); // Зацикливаем
      }
      setIsTransitioning(false);
    }, 100);
  };

  const handleGoToPlace = () => {
    if (isTransitioning || !currentPlace) return;
    
    if (location) {
      buildRouteWithYandex(
        location,
        { latitude: currentPlace.coordinates[0], longitude: currentPlace.coordinates[1] }
      );
    }
    
    setLikedPlaces(prev => [...prev, currentPlace.id]);
    setSwipeDirection('right');
    
    setTimeout(() => {
      nextCard();
    }, 300);
  };

  const handleSkipPlace = () => {
    if (isTransitioning) return;
    
    setSwipeDirection('left');
    
    setTimeout(() => {
      nextCard();
    }, 300);
  };

  const handleCategoryChange = (categoryId: string) => {
    if (isTransitioning) return;
    
    setSelectedCategory(categoryId);
    setCurrentIndex(0);
    setSwipeDirection(null);
    setDragOffset(0);
  };

  const handleDragStart = (clientX: number) => {
    if (isTransitioning) return;
    
    setIsDragging(true);
    const startX = clientX;
    
    const handleMove = (moveClientX: number) => {
      if (!isDragging) return;
      const diff = moveClientX - startX;
      setDragOffset(Math.max(-200, Math.min(200, diff))); // Ограничиваем диапазон
    };

    const handleEnd = () => {
      setIsDragging(false);
      
      if (Math.abs(dragOffset) > 80) { // Уменьшил порог для лучшей отзывчивости
        if (dragOffset > 0) {
          handleGoToPlace();
        } else {
          handleSkipPlace();
        }
      } else {
        setDragOffset(0);
      }
      
      // Очистка обработчиков
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };

    const handleMouseMove = (e: MouseEvent) => {
      e.preventDefault();
      handleMove(e.clientX);
    };

    const handleMouseUp = () => {
      handleEnd();
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX);
    };

    const handleTouchEnd = () => {
      handleEnd();
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    handleDragStart(e.touches[0].clientX);
  };

  if (!currentPlace) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        <Header 
          title="Выбор места"
          subtitle="Найдите интересные места в Ярославле"
          isDark={isDark}
          onThemeToggle={onThemeToggle}
        />
        <div className="p-4 pb-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center space-y-4">
            <div className="text-6xl">🎉</div>
            <h2 className="text-xl font-semibold">Все места просмотрены!</h2>
            <p className="text-muted-foreground">Выберите другую категорию или начните заново</p>
            <Button onClick={() => setCurrentIndex(0)} className="rounded-2xl">
              Начать заново
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <Header 
        title="Выбор места"
        subtitle="Свайпайте или выбирайте места"
        isDark={isDark}
        onThemeToggle={onThemeToggle}
      />

      <div className="p-4 pb-32 relative overflow-hidden">
        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Категории</h3>
            <Badge variant="outline" className="rounded-xl">
              {filteredPlaces.length} мест
            </Badge>
          </div>
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                className="rounded-2xl whitespace-nowrap"
                onClick={() => handleCategoryChange(category.id)}
              >
                <span className="mr-1">{category.emoji}</span>
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Progress indicator */}
        <div className="flex justify-center mb-6">
          <div className="flex space-x-2">
            {filteredPlaces.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 w-8 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-primary shadow-lg shadow-primary/50' : 
                  index < currentIndex ? 'bg-primary/50' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Card Stack */}
        <div className="relative max-w-sm mx-auto" style={{ height: '650px' }}>
          {/* Background cards */}
          {filteredPlaces[currentIndex + 1] && (
            <Card className="absolute inset-0 bg-card/80 backdrop-blur-sm scale-95 rotate-1 opacity-60 border-0 shadow-xl">
              <div className="h-full w-full rounded-2xl bg-gradient-to-br from-muted/50 to-accent/50"></div>
            </Card>
          )}

          {/* Main card */}
          <div 
            ref={cardRef}
            className={`absolute inset-0 cursor-grab active:cursor-grabbing transition-all duration-300 overflow-hidden rounded-2xl border-0 shadow-2xl backdrop-blur-sm bg-card ${
              swipeDirection === 'left' ? '-translate-x-full rotate-12 opacity-0' :
              swipeDirection === 'right' ? 'translate-x-full -rotate-12 opacity-0' : ''
            }`}
            style={{
              transform: isDragging 
                ? `translateX(${dragOffset}px) rotate(${dragOffset * 0.08}deg)` 
                : undefined,
              transition: isDragging ? 'none' : 'transform 0.3s ease-out, opacity 0.3s ease-out'
            }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {/* Image Carousel */}
            <div className="relative h-2/3">
              <Carousel className="w-full h-full">
                <CarouselContent>
                  {currentPlace.images.map((image, index) => (
                    <CarouselItem key={index}>
                      <ImageWithFallback 
                        src={image}
                        alt={`${currentPlace.name} - фото ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {currentPlace.images.length > 1 && (
                  <>
                    <CarouselPrevious className="absolute left-2 top-1/2 transform -translate-y-1/2" />
                    <CarouselNext className="absolute right-2 top-1/2 transform -translate-y-1/2" />
                  </>
                )}
              </Carousel>
              
              {/* Swipe indicators */}
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                dragOffset > 50 ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="bg-green-500 text-white px-6 py-3 rounded-2xl font-semibold transform rotate-12 shadow-lg">
                  ИДУ
                </div>
              </div>
              
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                dragOffset < -50 ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="bg-red-500 text-white px-6 py-3 rounded-2xl font-semibold transform -rotate-12 shadow-lg">
                  ПРОПУСТИТЬ
                </div>
              </div>

              {/* Rating badge */}
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-2 rounded-2xl flex items-center space-x-1 shadow-lg">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{currentPlace.rating}</span>
              </div>

              {/* Photo counter */}
              {currentPlace.images.length > 1 && (
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded-xl text-xs">
                  1/{currentPlace.images.length}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-6 space-y-4 bg-card/95 backdrop-blur-sm">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">{currentPlace.name}</h2>
                  <Badge variant="outline" className="rounded-xl border-primary/30 text-primary">
                    {categories.find(c => c.id === currentPlace.category)?.name}
                  </Badge>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{currentPlace.distance}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>до {currentPlace.openUntil}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {currentPlace.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {currentPlace.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs rounded-xl bg-accent/50">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="fixed bottom-28 left-1/2 transform -translate-x-1/2 flex space-x-6">
          <Button 
            size="lg" 
            variant="outline" 
            className="h-16 w-16 rounded-full border-2 border-red-500/50 hover:bg-red-50 dark:hover:bg-red-950 hover:border-red-500 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110"
            onClick={handleSkipPlace}
            disabled={isTransitioning}
          >
            <X className="h-6 w-6 text-red-500" />
          </Button>
          
          <Button 
            size="lg" 
            className="h-16 w-16 rounded-full border-2 border-green-500/50 bg-green-500 hover:bg-green-600 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110"
            onClick={handleGoToPlace}
            disabled={isTransitioning}
          >
            <Heart className="h-6 w-6 text-white fill-white" />
          </Button>
        </div>
      </div>
    </div>
  );
}