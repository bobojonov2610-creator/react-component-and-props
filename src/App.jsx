import Hello from "./components/Hello";

function App() {
  const a = 10;
  const b = 5;

  return (
    <div>
      <h1>qoshish: {a + b}</h1>
      <h1>chiqarish: {a - b}</h1>
      <h1>Kopaytirish: {a * b}</h1>
    </div>
  );
}

export default App;