import React, {lazy, Suspense} from 'react';
import {BrowserRouter, Route, Switch} from 'react-router-dom';

import GlobalStyles from './styles/GlobalStyles';
import NotFound from './pages/NotFound';
import Loader from './components/Loader';

const Home = lazy(() => import('./pages/Home'));
const People = lazy(() => import('./pages/People'));
const SuppliersCode = lazy(() => import('./pages/SuppliersCode'));
const PurchaseOrders = lazy(() => import('./pages/PurchaseOrders'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Videos = lazy(() => import('./pages/Videos'));

const HomePage = (props) => (
  <Suspense fallback={<Loader />}>
    <Home {...props} />
  </Suspense>
);
const PeoplePage = (props) => (
  <Suspense fallback={<Loader />}>
    <People {...props} />
  </Suspense>
);
const SuppliersCodePage = (props) => (
  <Suspense fallback={<Loader />}>
    <SuppliersCode {...props} />
  </Suspense>
);
const PurchaseOrdersPage = (props) => (
  <Suspense fallback={<Loader />}>
    <PurchaseOrders {...props} />
  </Suspense>
);
const PrivacyPolicyPage = (props) => (
  <Suspense fallback={<Loader />}>
    <PrivacyPolicy {...props} />
  </Suspense>
);
const VideosPage = (props) => (
  <Suspense fallback={<Loader />}>
    <Videos {...props} />
  </Suspense>
);

const Routes = [
  {path: '/', exact: true, render: HomePage},
  {path: '/people/:slug', exact: false, render: PeoplePage},
  {path: '/privacy-policy/', exact: true, render: PrivacyPolicyPage},
  {path: '/SuppliersCode/', exact: true, render: SuppliersCodePage},
  {path: '/PurchaseOrders/', exact: true, render: PurchaseOrdersPage},
  {path: '/videos/', exact: true, render: VideosPage},
];

const App = () => {
  return (
    <>
      <GlobalStyles />
      <main>
        <BrowserRouter>
          <Switch>
            {Routes.map((x, i) => (
              <Route
                key={i}
                path={x.path}
                exact={x.exact}
                component={x.render}
              />
            ))}
            <Route component={NotFound} />
          </Switch>
        </BrowserRouter>
      </main>
    </>
  );
};

export default App;
