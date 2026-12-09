import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { store } from "./redux/store/store.js";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import { RouterProvider } from "react-router-dom";
import router from "./router/route.jsx";
import SearchProvider from "./context/searchProvider.jsx";
import { Auth0Provider } from "@auth0/auth0-react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <SearchProvider>
        <RouterProvider router={router} />
      </SearchProvider>
      <Auth0Provider
        domain="dev-xvblcjfgmnpnh88i.us.auth0.com"
        clientId="wuiH4venHc7hJF8llw0beaS6Mt56E29Y"
        authorizationParams={{ redirect_uri: window.location.origin }}
      >
        <App />
      </Auth0Provider>
      <ToastContainer />
    </Provider>
  </StrictMode>,
);
