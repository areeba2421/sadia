export default function About() {
  return (
    <div className="space-y-6 text-center">
      <h2 className="text-2xl font-bold">About Us</h2>
      <div className="flex flex-col items-center gap-4">
        <img src="/pic.jpg" alt="About 1" className="w-64 rounded-xl shadow" />
        <img src="/vc.jpg" alt="About 2" className="w-64 rounded-xl shadow" />
      </div>
    </div>
  );
}