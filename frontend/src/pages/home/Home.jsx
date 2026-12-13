import { lazy, Suspense } from 'react';
import Intro from './components/Intro';
import Category from './components/Category';
import Cards from './components/Cards';

const ShopLook = lazy(() => import('./components/ShopLook'));
const GoogleReviewSection = lazy(() => import('../../components/GoogleReviewSection'));
const Social = lazy(() => import('./components/Social'));

const Home = () => {
  return (
    <div>
      <Intro />
      <Category />
      <Cards />
      <Suspense fallback={null}>
        <ShopLook />
        <GoogleReviewSection />
        <Social />
      </Suspense>
    </div>
  );
};

export default Home;