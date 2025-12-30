function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[rgb(var(--bg))]">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b border-[rgb(var(--border))] bg-[rgb(var(--bg)/0.8)] backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-lg font-semibold tracking-tight">
            Crypto Intelligence
            <span className="text-[rgb(var(--accent))]">.</span>
          </h1>

          <span className="text-sm text-[rgb(var(--muted))]">
            Live Market Overview
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;
