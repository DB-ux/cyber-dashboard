export default function App() {
  return (
    <div className="min-h-screen bg-cyber-bg text-white p-6 space-y-6">
      <h1 className="font-display text-4xl neon">🚀 Cyber Dashboard</h1>

      <div className="grid-cards">
        <div className="glass p-6 rounded-xl">
          <h2 className="text-lg">Active Users</h2>
          <p className="text-2xl font-bold">1,248</p>
        </div>

        <div className="glass p-6 rounded-xl">
          <h2 className="text-lg">Latency</h2>
          <p className="text-2xl font-bold">89 ms</p>
        </div>

        <div className="glass p-6 rounded-xl">
          <h2 className="text-lg">Conversion</h2>
          <p className="text-2xl font-bold">3.9%</p>
        </div>

        <div className="glass p-6 rounded-xl">
          <h2 className="text-lg">Errors</h2>
          <p className="text-2xl font-bold">0.13%</p>
        </div>
      </div>
    </div>
  );
}
