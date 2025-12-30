function CoinCard() {
  return (
    <div className="bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-xl p-5 transition hover:border-[rgb(var(--accent)/0.4)]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium tracking-tight">
            Bitcoin
          </h3>
          <span className="text-xs text-[rgb(var(--muted))]">
            BTC
          </span>
        </div>

        <span className="text-[rgb(var(--accent))] font-medium">
          $42,350
        </span>
      </div>

      <div className="mt-4 flex justify-between text-sm">
        <span className="text-[rgb(var(--muted))]">
          24h Change
        </span>
        <span className="text-[rgb(var(--accent))]">
          +2.45%
        </span>
      </div>
    </div>
  );
}

export default CoinCard;
