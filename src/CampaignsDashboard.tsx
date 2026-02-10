import { staticFile } from "remotion";

// Campaign data matching the Figma design
const campaigns = [
  {
    name: "Trendy Sneakers Spr...",
    budget: "$300.00/day",
    impressions: "2,049",
    clicks: "15.67%",
    ctr: "20.12%",
    conversion: "25.78%",
    conversionRate: "17.89%",
    toggle: "on" as const,
  },
  {
    name: "Shirts - Summer 2024",
    budget: "$300.00/day",
    impressions: "2,049",
    clicks: "15.67%",
    ctr: "20.12%",
    conversion: "25.78%",
    conversionRate: "17.89%",
    toggle: "off" as const,
  },
  {
    name: "Dresses - Spring 2024",
    budget: "$400.00/day",
    impressions: "1,250",
    clicks: "4.9%",
    ctr: "6.8%",
    conversion: "8.1%",
    conversionRate: "10.4%",
    toggle: "loading" as const,
  },
  {
    name: "Pants - Winter 2024",
    budget: "$150.00/day",
    impressions: "4,500",
    clicks: "5.6%",
    ctr: "7.2%",
    conversion: "9.3%",
    conversionRate: "11.5%",
    toggle: "on" as const,
  },
  {
    name: "Skirts - Summer 2024",
    budget: "$450.00/day",
    impressions: "3,200",
    clicks: "13.8%",
    ctr: "14.9%",
    conversion: "15.2%",
    conversionRate: "16.1%",
    toggle: "on" as const,
  },
  {
    name: "Shoes - Fall 2024",
    budget: "$500.00/day",
    impressions: "7,800",
    clicks: "18.3%",
    ctr: "19.7%",
    conversion: "20.5%",
    conversionRate: "21.8%",
    toggle: "on" as const,
  },
  {
    name: "Hats - Winter 2024",
    budget: "$320.00/day",
    impressions: "5,600",
    clicks: "23.4%",
    ctr: "24.6%",
    conversion: "25.3%",
    conversionRate: "26.9%",
    toggle: "on" as const,
  },
];

const columns = [
  { key: "name" as const, label: "Campaign name", align: "left" as const, width: "222px" },
  { key: "budget" as const, label: "Budget", align: "right" as const, width: "134px" },
  { key: "impressions" as const, label: "Impressions", align: "left" as const, width: "135px" },
  { key: "clicks" as const, label: "Clicks", align: "right" as const, width: "79px" },
  { key: "ctr" as const, label: "CTR", align: "right" as const, width: "79px" },
  { key: "conversion" as const, label: "Conversion", align: "right" as const, width: "124px" },
  { key: "conversionRate" as const, label: "Conversion rate", align: "right" as const, width: "157px" },
];

const totals: Record<string, string> = {
  name: "Totals:",
  budget: "$2,570.00",
  impressions: "—",
  clicks: "—",
  ctr: "—",
  conversion: "—",
  conversionRate: "—",
};

function Toggle({ state }: { state: "on" | "off" | "loading" }) {
  if (state === "on") {
    return (
      <div className="flex h-5 w-9 items-center justify-end rounded-full bg-[#16b364] p-0.5">
        <div className="h-4 w-4 rounded-full bg-white shadow-sm" />
      </div>
    );
  }
  if (state === "off") {
    return (
      <div className="flex h-5 w-9 items-center justify-start rounded-full bg-[#525252] p-0.5">
        <div className="h-4 w-4 rounded-full bg-white shadow-sm" />
      </div>
    );
  }
  // loading state
  return (
    <div className="flex h-5 w-9 items-center justify-center rounded-full bg-[#F79009] p-0.5">
      <div className="h-3 w-3 rounded-full bg-white shadow-sm" />
    </div>
  );
}

function SortIcon() {
  return (
    <img
      src={staticFile("assets/icon-sort.svg")}
      alt=""
      className="h-3 w-3"
    />
  );
}

function SideNavigation() {
  return (
    <div className="flex h-full w-[296px] shrink-0 flex-col border-r border-[#292929] bg-[#0f0f0f]">
      {/* Logo */}
      <div className="px-5 pt-6">
        <img
          src={staticFile("assets/logo.svg")}
          alt="ZeroClick"
          className="h-[30px] w-[134px]"
        />
      </div>

      {/* Workspace */}
      <div className="px-3 pt-4">
        <div className="overflow-hidden rounded-xl border border-[#292929] bg-white">
          <div className="flex items-center gap-2 px-3 py-1.5">
            <div className="flex items-center gap-2 px-2 py-1.5">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-[1.5px] border-[#0f0f0f]">
                <img
                  src={staticFile("assets/workspace-avatar.png")}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm leading-5 text-[#a3a3a3]">
                  Workspace
                </span>
                <span className="text-base font-semibold leading-6 text-[#f7f7f7]">
                  Ssense
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex flex-1 flex-col px-4 pt-6">
        <div className="flex flex-col pb-5">
          {/* Campaigns - Active */}
          <div className="py-0.5">
            <div className="flex items-center gap-3 rounded-md bg-[#292929] px-3 py-2">
              <img
                src={staticFile("assets/icon-campaigns.svg")}
                alt=""
                className="h-5 w-5"
              />
              <span className="text-base font-semibold leading-6 text-[#e5e5e5]">
                Campaigns
              </span>
            </div>
          </div>

          {/* Tracking */}
          <div className="py-0.5">
            <div className="flex items-center gap-3 rounded-md px-3 py-2">
              <img
                src={staticFile("assets/icon-tracking.svg")}
                alt=""
                className="h-5 w-5"
              />
              <span className="text-base font-semibold leading-6 text-[#d6d6d6]">
                Tracking
              </span>
            </div>
          </div>

          {/* Billing */}
          <div className="py-0.5">
            <div className="flex items-center gap-3 rounded-md px-3 py-2">
              <img
                src={staticFile("assets/icon-billing.svg")}
                alt=""
                className="h-5 w-5"
              />
              <span className="text-base font-semibold leading-6 text-[#d6d6d6]">
                Billing
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - User */}
      <div className="px-4 pb-6">
        <div className="flex items-center gap-4 border-t border-[#292929] px-2 pt-5">
          <div className="relative h-10 w-10 shrink-0 rounded-full border border-[rgba(0,0,0,0.08)]">
            <img
              src={staticFile("assets/user-avatar.png")}
              alt=""
              className="h-full w-full rounded-full object-cover"
            />
            <div className="absolute -bottom-px -right-px h-2.5 w-2.5 rounded-full border-[1.5px] border-[#0f0f0f] bg-[#47cd89]" />
          </div>
          <div className="flex flex-1 flex-col text-sm leading-5">
            <span className="font-semibold text-[#f7f7f7]">Olivia Rhye</span>
            <span className="text-[#a3a3a3]">Admin</span>
          </div>
          <img
            src={staticFile("assets/icon-chevron-down.svg")}
            alt=""
            className="h-5 w-5"
          />
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex flex-col px-8 pt-8">
      {/* Invisible breadcrumbs space */}
      <div className="h-7 opacity-0" />
      <div className="mt-6 flex h-10 items-center gap-6">
        <div className="flex flex-1 items-center">
          <h1 className="text-2xl font-semibold leading-8 text-[#f7f7f7]">
            Campaigns{" "}
          </h1>
        </div>
        <button className="flex items-center gap-1 rounded-lg bg-[#0f0f0f] border border-[#292929] px-3.5 py-2.5 shadow-sm">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 4.167v11.666M4.167 10h11.666" stroke="white" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="px-0.5 text-sm font-semibold leading-5 text-white">
            Create Campaign
          </span>
        </button>
      </div>
    </div>
  );
}

function FilterBar() {
  return (
    <div className="flex items-start gap-4 px-8">
      <div className="flex flex-1 items-center">
        <button className="flex items-center gap-1 rounded-lg border border-[#424242] bg-[#0f0f0f] px-3.5 py-2.5 shadow-sm">
          <img
            src={staticFile("assets/icon-calendar.svg")}
            alt=""
            className="h-5 w-5"
          />
          <span className="px-0.5 text-sm font-semibold leading-5 text-[#d6d6d6]">
            Last 12 Months
          </span>
          <img
            src={staticFile("assets/icon-chevron-down-sm.svg")}
            alt=""
            className="h-5 w-5"
          />
        </button>
      </div>

      <div className="flex w-[320px] min-w-[200px] flex-col gap-1.5">
        <div className="flex items-center gap-2 overflow-hidden rounded-lg border border-[#424242] bg-[#0f0f0f] px-3 py-2 shadow-sm">
          <div className="flex flex-1 items-center gap-2">
            <img
              src={staticFile("assets/icon-search.svg")}
              alt=""
              className="h-5 w-5"
            />
            <span className="flex-1 overflow-hidden text-ellipsis text-base leading-6 text-[#737373]">
              Search Campaign
            </span>
          </div>
          <div className="rounded border border-[#292929] px-1 py-px">
            <span className="text-xs font-medium leading-[18px] text-[#a3a3a3]">
              ⌘K
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DataTable() {
  return (
    <div className="flex px-8">
      <div className="flex w-full">
        {/* Toggle Column */}
        <div className="flex w-[60px] shrink-0 flex-col">
          {/* Header */}
          <div className="h-11 border-b border-[#292929] bg-[#141414]" />
          {/* Cells */}
          {campaigns.map((c, i) => (
            <div
              key={`toggle-${i}`}
              className="flex h-[72px] items-center border-b border-[#292929] px-3 py-4"
            >
              <Toggle state={c.toggle} />
            </div>
          ))}
          {/* Footer */}
          <div className="h-11 border-b border-[#292929] bg-[#141414]" />
        </div>

        {/* Data Columns */}
        {columns.map((col) => (
          <div
            key={col.key}
            className="flex flex-col"
            style={{ width: col.width, flexShrink: 0 }}
          >
            {/* Header */}
            <div
              className={`flex h-11 items-center gap-1 border-b border-[#292929] bg-[#141414] px-6 py-3 ${
                col.align === "right" ? "justify-end" : ""
              } ${col.align === "right" && col.key === "budget" ? "justify-center" : ""}`}
            >
              <span className="text-xs font-semibold leading-[18px] text-[#a3a3a3]">
                {col.label}{" "}
              </span>
              <SortIcon />
            </div>

            {/* Cells */}
            {campaigns.map((c, i) => (
              <div
                key={`${col.key}-${i}`}
                className={`flex h-[72px] items-center border-b border-[#292929] px-6 py-4 ${
                  col.align === "right" ? "justify-end" : ""
                }`}
              >
                {col.key === "name" ? (
                  <span className="overflow-hidden text-ellipsis text-sm font-medium leading-5 text-[#f7f7f7]">
                    {c[col.key]}
                  </span>
                ) : col.key === "budget" ? (
                  <span className="text-right text-sm leading-5 text-[#f7f7f7]">
                    {c[col.key]}
                  </span>
                ) : (
                  <span className="text-sm font-medium leading-5 text-[#f7f7f7]">
                    {c[col.key]}
                  </span>
                )}
              </div>
            ))}

            {/* Footer */}
            <div
              className={`flex h-11 items-center border-b border-[#292929] bg-[#141414] px-6 py-3 ${
                col.align === "right" ? "justify-end" : ""
              }`}
            >
              <span
                className={`text-sm font-medium leading-5 ${
                  col.key === "name"
                    ? "text-xs text-[#a3a3a3]"
                    : col.key === "budget"
                      ? "text-[#f7f7f7]"
                      : "text-[#f7f7f7]"
                }`}
              >
                {totals[col.key]}
              </span>
            </div>
          </div>
        ))}

        {/* Actions Column */}
        <div className="flex w-[90px] shrink-0 flex-col">
          {/* Header */}
          <div className="h-11 border-b border-[#292929] bg-[#141414]" />
          {/* Cells */}
          {campaigns.map((_, i) => (
            <div
              key={`actions-${i}`}
              className="flex h-[72px] items-center gap-0.5 border-b border-[#292929] p-4"
            >
              <button className="flex items-center justify-center overflow-hidden rounded-md p-1.5">
                <img
                  src={staticFile("assets/icon-edit.svg")}
                  alt="Edit"
                  className="h-4 w-4"
                />
              </button>
              <button className="flex items-center justify-center overflow-hidden rounded-md p-1.5">
                <img
                  src={staticFile("assets/icon-trash.svg")}
                  alt="Delete"
                  className="h-4 w-4"
                />
              </button>
            </div>
          ))}
          {/* Footer */}
          <div className="h-11 border-b border-[#292929] bg-[#141414]" />
        </div>
      </div>
    </div>
  );
}

function SuccessToast() {
  return (
    <div className="absolute bottom-[23px] right-[30px] flex items-center gap-4 rounded-xl border border-[#424242] bg-[#141414] p-4 shadow-md">
      <img
        src={staticFile("assets/icon-check.svg")}
        alt=""
        className="h-4 w-4 shrink-0"
      />
      <span className="text-sm font-semibold leading-5 text-[#d6d6d6]">
        Campaign successfully created
      </span>
    </div>
  );
}

export const CampaignsDashboard: React.FC = () => {
  return (
    <div
      className="relative flex h-full w-full bg-[#0f0f0f]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <SideNavigation />

      <div className="relative flex flex-1 flex-col">
        <Header />

        <div className="flex flex-col gap-4 pt-8">
          <FilterBar />
          <DataTable />
        </div>

        <SuccessToast />
      </div>
    </div>
  );
};
