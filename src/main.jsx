import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux";
import { store } from './Redux/store.jsx';

createRoot(document.getElementById('root')).render(
  
  <Provider store={store}>

    <App />

  </Provider>

  // Here we wrap our app component with provider by which we can join our react code with redux code.

  // Important thing is that we should also passes store in provider.
  
)
