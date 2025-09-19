export default function Home() {
  return (
    <div className="space-y-6 
    text-center">
      <h2 className="text-2xl 
      font-bold">Welcome to Home Page</h2>
          {/* Images container */}     
      <div className="flex flex-col items-center gap-4">
        <img src="/pic.jpg" alt="Home 1" 
        className="w-64 rounded-xl shadow" />
        <img src="/vc.jpg" alt="Home 2" 
        className="w-64 rounded-x2 shadow" />
      </div>
    </div>
  );
}