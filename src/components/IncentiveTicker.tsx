const INCENTIVES = [
  { name: 'PEL Refrigerator', amount: 'Rs.500' },
  { name: 'PEL AC', amount: 'Rs.500' },
  { name: 'XIAOMI LED', amount: 'Rs.500' },
  { name: 'Dawlance Refrigerator', amount: 'Rs.500' },
  { name: 'KENWOOD Refrigerator', amount: 'Rs.1000' },
  { name: 'KENWOOD AC', amount: 'Rs.500' },
  { name: 'American General AC', amount: 'Rs.1000' },
];

function IncentiveItems({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <span className="flex shrink-0 items-center gap-5 pr-5" aria-hidden={duplicate || undefined}>
      {INCENTIVES.map((item) => (
        <span key={item.name} className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold tracking-wide text-neutral-700 sm:text-xs">
          <span>{item.name}</span>
          <span className="font-extrabold tabular-nums text-emerald-600">{item.amount}</span>
          <span className="ml-3 h-1 w-1 rounded-full bg-neutral-300" aria-hidden="true" />
        </span>
      ))}
    </span>
  );
}

export function IncentiveTicker() {
  return (
    <div className="incentive-marquee flex h-[30px] items-center overflow-hidden border-b border-neutral-200 bg-white" aria-label="Sales incentives">
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="incentive-marquee-track flex w-max items-center">
          <IncentiveItems />
          <IncentiveItems duplicate />
        </div>
      </div>
    </div>
  );
}
