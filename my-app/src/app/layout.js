import "./globals.css";
import StoreProvider from "@/redux/store/storeprovider";

export const metadata = {
  title: "Next App for practicing MERN and RTK",
  description: "Created by Araf",
};

import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <body>
        <Toaster
          position="bottom-right"
          toastOptions={{ style: { background: "#333", color: "#fff" } }}
        />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
