import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {AppRouterProvider} from "./routes/route.tsx";
import {AppApolloProvider} from "./apollo/client.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <AppApolloProvider>
      <AppRouterProvider>
          <App />
      </AppRouterProvider>
      </AppApolloProvider>

  </StrictMode>,
)
