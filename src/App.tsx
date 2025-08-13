import React from "react";
// Aquí es donde se importas el componente desde Contador.tsx
import Contador from "./Contador";

const App: React.FC = () => {
  return (
    <div>
      {/* Aquí es donde se usa el componente Contador */}
      <Contador />
    </div>
  );
};
export default App;
