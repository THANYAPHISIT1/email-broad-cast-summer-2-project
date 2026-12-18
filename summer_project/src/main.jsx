import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { store } from './store/store.js'
import { logout } from './store/slices/authSlice'
import { setUnauthorizedHandler } from './utils/api'

// A 401 from the API means the session ended on the server: log out so the
// route guard sends the user back to /login.
setUnauthorizedHandler(() => store.dispatch(logout()))

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
