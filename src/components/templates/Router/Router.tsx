import { FC } from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import { routes } from '~/routes';

// Old links used HashRouter (/portfolio/#/); drop the leftover "#/" from the address bar.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
}

export const Router: FC = () => (
  <BrowserRouter basename={process.env.PUBLIC_URL}>
    <Switch>
      {routes.map((route, i) => (
        <Route key={i} exact {...route} />
      ))}
    </Switch>
  </BrowserRouter>
);
