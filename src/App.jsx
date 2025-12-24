import { RouterProvider, ScrollRestoration } from "react-router";
import router from "./routes";
import AuthProvider from "./context/AuthProvider";
import ThemeProvider from "./context/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router}>
          <ScrollRestoration />
        </RouterProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
