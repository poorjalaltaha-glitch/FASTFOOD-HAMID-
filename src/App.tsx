import {useEffect, useState} from 'react';
import {AppRoute, CategoryId} from './data/menuData';
import {useLocalStorage} from './hooks/useLocalStorage';
import {AppHeader} from './components/AppHeader';
import {MobileBottomNav} from './components/MobileBottomNav';
import {AppFooter} from './components/AppFooter';
import {OfflineIndicator} from './components/OfflineIndicator';
import {OrderListSheet, OrderMap} from './components/OrderListSheet';
import {HomeView} from './components/HomeView';
import {MenuView} from './components/MenuView';
import {CategoriesView} from './components/CategoriesView';
import {ProductDetailView} from './components/ProductDetailView';
import {AboutView} from './components/AboutView';
import {ContactView} from './components/ContactView';
import {FaqView} from './components/FaqView';

function resolveInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  const tab = params.get('tab');
  const valid: AppRoute[] = ['home', 'menu', 'categories', 'about', 'contact', 'faq'];
  if (tab && valid.includes(tab as AppRoute)) {
    return tab as AppRoute;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(resolveInitialRoute);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('همه');
  const [selectedProductId, setSelectedProductId] = useState<string>('pizza-special');
  const [orderSheetOpen, setOrderSheetOpen] = useState(false);

  const [orderMap, setOrderMap] = useLocalStorage<OrderMap>('hamid-order-list', {});
  const [favorites, setFavorites] = useLocalStorage<string[]>('hamid-favorites', []);

  const totalOrderCount = Object.values(orderMap).reduce((sum, n) => sum + n, 0);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [route, selectedProductId]);

  const navigate = (nextRoute: AppRoute, filterCategory?: CategoryId) => {
    if (filterCategory) {
      setSelectedCategory(filterCategory);
    }
    setRoute(nextRoute);
  };

  const openDetail = (id: string) => {
    setSelectedProductId(id);
    setRoute('detail');
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const updateQty = (id: string, delta: number) => {
    setOrderMap((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const clone = {...prev};
        delete clone[id];
        return clone;
      }
      return {...prev, [id]: next};
    });
  };

  const clearOrderList = () => setOrderMap({});

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#0B0B0D] text-white">
      <AppHeader
        activeRoute={route}
        onNavigate={(r) => navigate(r)}
        orderCount={totalOrderCount}
        onOpenOrderList={() => setOrderSheetOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            onNavigate={navigate}
            onOpenDetail={openDetail}
            orderMap={orderMap}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onUpdateQty={updateQty}
          />
        )}

        {route === 'menu' && (
          <MenuView
            activeCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onOpenDetail={openDetail}
            orderMap={orderMap}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onUpdateQty={updateQty}
          />
        )}

        {route === 'categories' && (
          <CategoriesView
            onSelectCategory={(cat) => navigate('menu', cat)}
          />
        )}

        {route === 'detail' && (
          <ProductDetailView
            productId={selectedProductId}
            onSelectProduct={openDetail}
            onBackToMenu={() => navigate('menu')}
            qty={orderMap[selectedProductId] ?? 0}
            isFavorite={favorites.includes(selectedProductId)}
            onToggleFavorite={toggleFavorite}
            onUpdateQty={updateQty}
          />
        )}

        {route === 'about' && <AboutView onNavigate={navigate} />}

        {route === 'contact' && <ContactView onNavigate={(r) => navigate(r)} />}

        {route === 'faq' && <FaqView />}
      </main>

      <AppFooter onNavigate={navigate} />

      <MobileBottomNav
        activeRoute={route}
        onNavigate={(r) => navigate(r)}
        orderCount={totalOrderCount}
        onOpenOrderList={() => setOrderSheetOpen(true)}
      />

      <OrderListSheet
        open={orderSheetOpen}
        onClose={() => setOrderSheetOpen(false)}
        items={orderMap}
        onUpdateQty={updateQty}
        onClear={clearOrderList}
        onGoToMenu={() => navigate('menu')}
      />

      <OfflineIndicator />
    </div>
  );
}
