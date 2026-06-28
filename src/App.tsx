import React from "react";
import { Header } from "./components/Header/Header";
import JsonFormatPage from "./pages/JsonFormatPage/JsonFormatPage";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentKey="json" />
      <main className="pt-16 py-6">
        <JsonFormatPage />
      </main>
    </div>
  );
};

export default App;
