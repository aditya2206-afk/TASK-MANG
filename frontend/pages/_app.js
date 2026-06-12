import React from "react";
import "../styles/globals.css";
import ToastProvider from "../components/ToastProvider";

function MyApp({ Component, pageProps }) {
  return (
    <ToastProvider>
      <Component {...pageProps} />
    </ToastProvider>
  );
}

export default MyApp;
