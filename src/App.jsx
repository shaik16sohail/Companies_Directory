import ThemeToggle from './components/ThemeToggle';

function App() {
  return (
    <>
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white flex flex-col items-center justify-center transition-colors duration-300">
        <h1 className="text-4xl font-bold mt-4">Dark Mode Test</h1>
        <p className="text-lg">Click the button to toggle theme.</p>
      </div>
    </>
    
  );
}

export default App;
