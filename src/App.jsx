import { useMemo, useState } from 'react';

/**
 * Mock subscriber records used to power the Phase 1 historical CLV wireframe.
 * CLV definition:
 * historical_clv_net = total_subscription_revenue + total_addon_revenue + total_cross_purchase_revenue - refunds_chargebacks
 */
const subscribers = [
  {
    subscriber_id: 'S-1001',
    client: 'Northstar Media',
    first_seen_date: '2019-03-12',
    status: 'active',
    acquisition_channel: 'Paid Search',
    auto_renew: true,
    billing_frequency: 'annual',
    products: [{ name: 'News+', format: 'digital', cadence: 'annual' }],
    total_subscription_revenue: 1200,
    total_addon_revenue: 180,
    total_cross_purchase_revenue: 0,
    refunds_chargebacks: 45,
  },
  {
    subscriber_id: 'S-1002',
    client: 'Northstar Media',
    first_seen_date: '2020-06-22',
    status: 'lapsed',
    acquisition_channel: 'Affiliate',
    auto_renew: false,
    billing_frequency: 'monthly',
    products: [{ name: 'Sunday Print', format: 'print', cadence: 'monthly' }],
    total_subscription_revenue: 540,
    total_addon_revenue: 40,
    total_cross_purchase_revenue: 55,
    refunds_chargebacks: 20,
  },
  {
    subscriber_id: 'S-1003',
    client: 'Evergreen Finance',
    first_seen_date: '2018-11-05',
    status: 'active',
    acquisition_channel: 'Email',
    auto_renew: true,
    billing_frequency: 'annual',
    products: [
      { name: 'Investor Pro', format: 'digital', cadence: 'annual' },
      { name: 'Tax Planner', format: 'bundle', cadence: 'annual' },
    ],
    total_subscription_revenue: 1960,
    total_addon_revenue: 340,
    total_cross_purchase_revenue: 420,
    refunds_chargebacks: 50,
  },
  {
    subscriber_id: 'S-1004',
    client: 'Evergreen Finance',
    first_seen_date: '2022-01-18',
    status: 'churned',
    acquisition_channel: 'Organic',
    auto_renew: false,
    billing_frequency: 'monthly',
    products: [{ name: 'Markets Daily', format: 'digital', cadence: 'monthly' }],
    total_subscription_revenue: 220,
    total_addon_revenue: 20,
    total_cross_purchase_revenue: 0,
    refunds_chargebacks: 35,
  },
  {
    subscriber_id: 'S-1005',
    client: 'Northstar Media',
    first_seen_date: '2017-09-09',
    status: 'active',
    acquisition_channel: 'Paid Social',
    auto_renew: true,
    billing_frequency: 'annual',
    products: [
      { name: 'All Access Bundle', format: 'bundle', cadence: 'annual' },
      { name: 'Cooking+', format: 'digital', cadence: 'annual' },
      { name: 'Travel Mag', format: 'print', cadence: 'annual' },
    ],
    total_subscription_revenue: 2400,
    total_addon_revenue: 500,
    total_cross_purchase_revenue: 620,
    refunds_chargebacks: 75,
  },
  {
    subscriber_id: 'S-1006',
    client: 'Metro Health',
    first_seen_date: '2021-04-11',
    status: 'active',
    acquisition_channel: 'Paid Search',
    auto_renew: true,
    billing_frequency: 'monthly',
    products: [{ name: 'Wellness Basic', format: 'digital', cadence: 'monthly' }],
    total_subscription_revenue: 740,
    total_addon_revenue: 90,
    total_cross_purchase_revenue: 120,
    refunds_chargebacks: 10,
  },
  {
    subscriber_id: 'S-1007',
    client: 'Metro Health',
    first_seen_date: '2019-08-02',
    status: 'lapsed',
    acquisition_channel: 'Referral',
    auto_renew: false,
    billing_frequency: 'monthly',
    products: [
      { name: 'Wellness Basic', format: 'digital', cadence: 'monthly' },
      { name: 'Nutrition Pro', format: 'bundle', cadence: 'monthly' },
    ],
    total_subscription_revenue: 1020,
    total_addon_revenue: 120,
    total_cross_purchase_revenue: 190,
    refunds_chargebacks: 45,
  },
  {
    subscriber_id: 'S-1008',
    client: 'Evergreen Finance',
    first_seen_date: '2016-02-17',
    status: 'active',
    acquisition_channel: 'Direct Mail',
    auto_renew: true,
    billing_frequency: 'annual',
    products: [
      { name: 'Investor Pro', format: 'digital', cadence: 'annual' },
      { name: 'Retirement Brief', format: 'print', cadence: 'annual' },
    ],
    total_subscription_revenue: 2650,
    total_addon_revenue: 300,
    total_cross_purchase_revenue: 700,
    refunds_chargebacks: 90,
  },
  {
    subscriber_id: 'S-1009',
    client: 'Metro Health',
    first_seen_date: '2023-03-02',
    status: 'churned',
    acquisition_channel: 'Affiliate',
    auto_renew: false,
    billing_frequency: 'monthly',
    products: [{ name: 'Fitness Weekly', format: 'print', cadence: 'monthly' }],
    total_subscription_revenue: 140,
    total_addon_revenue: 10,
    total_cross_purchase_revenue: 0,
    refunds_chargebacks: 25,
  },
  {
    subscriber_id: 'S-1010',
    client: 'Northstar Media',
    first_seen_date: '2018-12-29',
    status: 'active',
    acquisition_channel: 'Organic',
    auto_renew: true,
    billing_frequency: 'annual',
    products: [
      { name: 'News+', format: 'digital', cadence: 'annual' },
      { name: 'Puzzle Club', format: 'digital', cadence: 'annual' },
    ],
    total_subscription_revenue: 1540,
    total_addon_revenue: 250,
    total_cross_purchase_revenue: 260,
    refunds_chargebacks: 30,
  },
  {
    subscriber_id: 'S-1011',
    client: 'Evergreen Finance',
    first_seen_date: '2021-10-15',
    status: 'active',
    acquisition_channel: 'Paid Social',
    auto_renew: true,
    billing_frequency: 'monthly',
    products: [{ name: 'Tax Planner', format: 'bundle', cadence: 'monthly' }],
    total_subscription_revenue: 680,
    total_addon_revenue: 95,
    total_cross_purchase_revenue: 140,
    refunds_chargebacks: 18,
  },
  {
    subscriber_id: 'S-1012',
    client: 'Metro Health',
    first_seen_date: '2017-07-28',
    status: 'lapsed',
    acquisition_channel: 'Email',
    auto_renew: false,
    billing_frequency: 'annual',
    products: [
      { name: 'Wellness Premium', format: 'bundle', cadence: 'annual' },
      { name: 'Family Nutrition', format: 'digital', cadence: 'annual' },
      { name: 'Health Digest', format: 'print', cadence: 'annual' },
    ],
    total_subscription_revenue: 1880,
    total_addon_revenue: 210,
    total_cross_purchase_revenue: 460,
    refunds_chargebacks: 70,
  },
];

const tenureBands = [
  { key: '0-1', label: '0-1 years', min: 0, max: 1 },
  { key: '1-3', label: '1-3 years', min: 1, max: 3 },
  { key: '3-5', label: '3-5 years', min: 3, max: 5 },
  { key: '5+', label: '5+ years', min: 5, max: Infinity },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value || 0);

const median = (arr) => {
  if (!arr.length) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
};

const getHistoricalClv = (subscriber) =>
  subscriber.total_subscription_revenue +
  subscriber.total_addon_revenue +
  subscriber.total_cross_purchase_revenue -
  subscriber.refunds_chargebacks;

const getTenureYears = (firstSeenDate) => {
  const start = new Date(firstSeenDate);
  const now = new Date();
  const yearMs = 1000 * 60 * 60 * 24 * 365.25;
  return Math.max(0, (now.getTime() - start.getTime()) / yearMs);
};

const getCohortLabel = (firstSeenDate) => {
  const date = new Date(firstSeenDate);
  return `${date.getFullYear()} Q${Math.floor(date.getMonth() / 3) + 1}`;
};

const classifyProductMix = (products) => {
  if (products.length === 1 && products[0].format !== 'bundle') return 'Single Product';
  if (products.some((product) => product.format === 'bundle') && products.length <= 2) return 'Bundle';
  return 'Cross-Purchasers';
};

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
        {subtitle ? <p className="text-sm text-zinc-600">{subtitle}</p> : null}
      </div>
    </div>
  );
}

function Card({ children, className = '' }) {
  return <div className={`rounded-lg border border-zinc-300 bg-white p-4 shadow-sm ${className}`}>{children}</div>;
}

function KpiTile({ label, value, hint }) {
  return (
    <Card>
      <p className="text-xs uppercase tracking-wide text-zinc-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-zinc-900">{value}</p>
      {hint ? <p className="mt-1 text-xs text-zinc-500">{hint}</p> : null}
    </Card>
  );
}

function FilterBar({ filters, setFilters, options }) {
  const updateFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="grid grid-cols-1 gap-3 rounded-lg border border-zinc-300 bg-white p-4 md:grid-cols-2 lg:grid-cols-5">
      <label className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-zinc-600">
        Start Date
        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => updateFilter('startDate', e.target.value)}
          className="rounded border border-zinc-300 px-2 py-2 text-sm text-zinc-900"
        />
      </label>
      <label className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-zinc-600">
        End Date
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => updateFilter('endDate', e.target.value)}
          className="rounded border border-zinc-300 px-2 py-2 text-sm text-zinc-900"
        />
      </label>
      <label className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-zinc-600">
        Client
        <select
          value={filters.client}
          onChange={(e) => updateFilter('client', e.target.value)}
          className="rounded border border-zinc-300 px-2 py-2 text-sm text-zinc-900"
        >
          <option value="all">All Clients</option>
          {options.clients.map((client) => (
            <option key={client} value={client}>
              {client}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-zinc-600">
        Acquisition Channel
        <select
          value={filters.channel}
          onChange={(e) => updateFilter('channel', e.target.value)}
          className="rounded border border-zinc-300 px-2 py-2 text-sm text-zinc-900"
        >
          <option value="all">All Channels</option>
          {options.channels.map((channel) => (
            <option key={channel} value={channel}>
              {channel}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-zinc-600">
        Subscriber Status
        <select
          value={filters.status}
          onChange={(e) => updateFilter('status', e.target.value)}
          className="rounded border border-zinc-300 px-2 py-2 text-sm text-zinc-900"
        >
          <option value="all">All Statuses</option>
          {options.statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

const PlaceholderBars = ({ rows }) => {
  const max = Math.max(...rows.map((row) => row.value), 1);
  return (
    <div className="space-y-3">
      {rows.map((row) => (
        <div key={row.label} className="space-y-1">
          <div className="flex items-center justify-between text-xs text-zinc-600">
            <span>{row.label}</span>
            <span>{formatCurrency(row.value)}</span>
          </div>
          <div className="h-3 rounded bg-zinc-200">
            <div className="h-3 rounded bg-zinc-500" style={{ width: `${(row.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [filters, setFilters] = useState({
    startDate: '2016-01-01',
    endDate: '2024-12-31',
    client: 'all',
    channel: 'all',
    status: 'all',
  });

  const filterOptions = useMemo(
    () => ({
      clients: [...new Set(subscribers.map((record) => record.client))],
      channels: [...new Set(subscribers.map((record) => record.acquisition_channel))],
      statuses: [...new Set(subscribers.map((record) => record.status))],
    }),
    [],
  );

  const filtered = useMemo(() => {
    const start = new Date(filters.startDate);
    const end = new Date(filters.endDate);

    return subscribers
      .filter((row) => {
        const firstSeen = new Date(row.first_seen_date);
        return (
          firstSeen >= start &&
          firstSeen <= end &&
          (filters.client === 'all' || row.client === filters.client) &&
          (filters.channel === 'all' || row.acquisition_channel === filters.channel) &&
          (filters.status === 'all' || row.status === filters.status)
        );
      })
      .map((row) => ({
        ...row,
        historicalClvNet: getHistoricalClv(row),
        tenureYears: getTenureYears(row.first_seen_date),
        cohort: getCohortLabel(row.first_seen_date),
        productMix: classifyProductMix(row.products),
      }));
  }, [filters]);

  const kpis = useMemo(() => {
    const clvValues = filtered.map((row) => row.historicalClvNet);
    const totalRevenue = filtered.reduce((sum, row) => sum + row.historicalClvNet, 0);
    const avgClv = clvValues.length ? totalRevenue / clvValues.length : 0;
    const avgTenure = filtered.length ? filtered.reduce((sum, row) => sum + row.tenureYears, 0) / filtered.length : 0;

    return {
      avgClv,
      medianClv: median(clvValues),
      totalRevenue,
      avgTenure,
    };
  }, [filtered]);

  const cohortStats = useMemo(() => {
    const grouped = filtered.reduce((acc, row) => {
      acc[row.cohort] ??= { cohort: row.cohort, clv: 0, count: 0 };
      acc[row.cohort].clv += row.historicalClvNet;
      acc[row.cohort].count += 1;
      return acc;
    }, {});

    return Object.values(grouped)
      .map((row) => ({ ...row, avgClv: row.count ? row.clv / row.count : 0 }))
      .sort((a, b) => a.cohort.localeCompare(b.cohort));
  }, [filtered]);

  const productMixStats = useMemo(() => {
    const types = ['Single Product', 'Bundle', 'Cross-Purchasers'];
    return types.map((type) => {
      const rows = filtered.filter((row) => row.productMix === type);
      const total = rows.reduce((sum, row) => sum + row.historicalClvNet, 0);
      return {
        type,
        count: rows.length,
        avgClv: rows.length ? total / rows.length : 0,
      };
    });
  }, [filtered]);

  const tenureStats = useMemo(() => {
    return tenureBands.map((band) => {
      const rows = filtered.filter((row) => row.tenureYears >= band.min && row.tenureYears < band.max);
      const avgClv = rows.length ? rows.reduce((sum, row) => sum + row.historicalClvNet, 0) / rows.length : 0;
      const churnRate = rows.length ? rows.filter((row) => row.status === 'churned').length / rows.length : 0;
      return { label: band.label, avgClv, churnRate };
    });
  }, [filtered]);

  const paymentStats = useMemo(() => {
    const byAutoRenew = [
      { label: 'Auto-renew', rows: filtered.filter((row) => row.auto_renew) },
      { label: 'Manual', rows: filtered.filter((row) => !row.auto_renew) },
    ].map((bucket) => ({
      ...bucket,
      avgClv: bucket.rows.length ? bucket.rows.reduce((sum, row) => sum + row.historicalClvNet, 0) / bucket.rows.length : 0,
    }));

    const byFrequency = [
      { label: 'Monthly', rows: filtered.filter((row) => row.billing_frequency === 'monthly') },
      { label: 'Annual', rows: filtered.filter((row) => row.billing_frequency === 'annual') },
    ].map((bucket) => ({
      ...bucket,
      avgClv: bucket.rows.length ? bucket.rows.reduce((sum, row) => sum + row.historicalClvNet, 0) / bucket.rows.length : 0,
    }));

    return { byAutoRenew, byFrequency };
  }, [filtered]);

  const topProfile = useMemo(() => {
    if (!filtered.length) {
      return { avgClv: 0, topCount: 0, profile: [] };
    }

    const sorted = [...filtered].sort((a, b) => b.historicalClvNet - a.historicalClvNet);
    const topCount = Math.max(1, Math.ceil(sorted.length * 0.2));
    const topRows = sorted.slice(0, topCount);

    const topAvgClv = topRows.reduce((sum, row) => sum + row.historicalClvNet, 0) / topRows.length;
    const dominantChannel = mode(topRows.map((row) => row.acquisition_channel));
    const dominantStatus = mode(topRows.map((row) => row.status));
    const dominantPayment = mode(topRows.map((row) => (row.auto_renew ? 'Auto-renew' : 'Manual')));
    const dominantFrequency = mode(topRows.map((row) => row.billing_frequency));

    return {
      avgClv: topAvgClv,
      topCount,
      profile: [
        `Most common acquisition channel: ${dominantChannel}`,
        `Most common status: ${dominantStatus}`,
        `Most common payment type: ${dominantPayment}`,
        `Most common billing frequency: ${dominantFrequency}`,
      ],
    };
  }, [filtered]);

  return (
    <main className="min-h-screen px-4 py-6 md:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900">Customer Lifetime Value (CLV) Dashboard</h1>
              <p className="text-sm text-zinc-600">Phase 1: Historical CLV analysis wireframe (mocked data)</p>
            </div>
            <button className="rounded-md border border-zinc-400 bg-zinc-900 px-4 py-2 text-sm font-medium text-white">
              Export
            </button>
          </div>
          <FilterBar filters={filters} setFilters={setFilters} options={filterOptions} />
        </header>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <KpiTile label="Avg CLV" value={formatCurrency(kpis.avgClv)} hint="Historical net CLV" />
          <KpiTile label="Median CLV" value={formatCurrency(kpis.medianClv)} hint="Across filtered subscribers" />
          <KpiTile label="Total Revenue" value={formatCurrency(kpis.totalRevenue)} hint="Net of refunds/chargebacks" />
          <KpiTile label="Avg Tenure" value={`${kpis.avgTenure.toFixed(1)} years`} hint="From first seen date" />
        </section>

        <section>
          <SectionHeader title="CLV by Acquisition Cohort" subtitle="Quarterly cohort CLV and subscriber counts" />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <PlaceholderBars rows={cohortStats.map((row) => ({ label: row.cohort, value: row.avgClv }))} />
            </Card>
            <Card>
              <table className="w-full text-left text-xs">
                <thead className="text-zinc-500">
                  <tr>
                    <th className="pb-2">Cohort</th>
                    <th className="pb-2">Subs</th>
                    <th className="pb-2 text-right">Avg CLV</th>
                  </tr>
                </thead>
                <tbody>
                  {cohortStats.map((row) => (
                    <tr key={row.cohort} className="border-t border-zinc-200 text-zinc-700">
                      <td className="py-2">{row.cohort}</td>
                      <td className="py-2">{row.count}</td>
                      <td className="py-2 text-right">{formatCurrency(row.avgClv)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </section>

        <section>
          <SectionHeader title="CLV by Product Mix" subtitle="Single Product vs Bundle vs Cross-Purchasers" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {productMixStats.map((stat) => (
              <Card key={stat.type}>
                <p className="text-sm font-semibold text-zinc-800">{stat.type}</p>
                <p className="mt-3 text-2xl font-semibold">{formatCurrency(stat.avgClv)}</p>
                <p className="mt-2 text-xs text-zinc-600">{stat.count} subscribers in selection</p>
                <div className="mt-3 h-2 rounded bg-zinc-200">
                  <div className="h-2 rounded bg-zinc-500" style={{ width: `${Math.min(100, stat.avgClv / 35)}%` }} />
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="CLV by Tenure Bands" subtitle="Average CLV bars + churn trend placeholder" />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <PlaceholderBars rows={tenureStats.map((row) => ({ label: row.label, value: row.avgClv }))} />
            </Card>
            <Card>
              <p className="mb-4 text-sm font-medium text-zinc-700">Churn Trend (placeholder line)</p>
              <div className="relative h-28 rounded border border-dashed border-zinc-300 bg-zinc-50">
                <svg className="h-full w-full" viewBox="0 0 200 100" preserveAspectRatio="none" aria-label="churn line placeholder">
                  <polyline
                    fill="none"
                    stroke="#52525b"
                    strokeWidth="2"
                    points={tenureStats
                      .map((row, index) => `${index * 66},${90 - row.churnRate * 70}`)
                      .join(' ')}
                  />
                </svg>
              </div>
            </Card>
          </div>
        </section>

        <section>
          <SectionHeader title="CLV by Payment & Frequency" subtitle="Auto-renew vs Manual and Monthly vs Annual" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <p className="mb-3 text-sm font-semibold">Auto-renew vs Manual</p>
              <PlaceholderBars rows={paymentStats.byAutoRenew.map((row) => ({ label: row.label, value: row.avgClv }))} />
            </Card>
            <Card>
              <p className="mb-3 text-sm font-semibold">Monthly vs Annual</p>
              <PlaceholderBars rows={paymentStats.byFrequency.map((row) => ({ label: row.label, value: row.avgClv }))} />
            </Card>
          </div>
        </section>

        <section>
          <SectionHeader title="High-Value Subscriber Profile" subtitle="Top 20% by historical CLV" />
          <Card>
            <p className="text-sm text-zinc-600">{topProfile.topCount} subscribers in the top cohort of the current filter context.</p>
            <p className="mt-2 text-2xl font-semibold">{formatCurrency(topProfile.avgClv)} avg CLV</p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-700">
              {topProfile.profile.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        </section>
      </div>
    </main>
  );
}

function mode(values) {
  if (!values.length) return 'N/A';
  const counts = values.reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}
