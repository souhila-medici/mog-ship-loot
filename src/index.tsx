import './index.css';
import { PrimeReactProvider } from 'primereact/api';
import { saveFleet, store } from '@/model/store.ts';
import { Provider } from 'react-redux';
import { App } from '@/App.tsx';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';

store.subscribe(() => {
  saveFleet(store.getState());
});

const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <StrictMode>
    <Provider store={store}>
      <PrimeReactProvider>
        <App />
      </PrimeReactProvider>
    </Provider>
  </StrictMode>,
);
