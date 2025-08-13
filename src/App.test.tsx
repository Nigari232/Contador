import React from "react";
import Contador from "./Contador";

const App: React.FC = () => {
  return (
    <div>
      <Contador />
    </div>
  );
};

//  Esto es importante para que App.test.tsx pueda importar App
export default App;
