import {
  Activity,
  Bot,
  ChevronRight,
  FolderKanban,
  LayoutGrid,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Users,
} from 'lucide-react';

export interface WorkspaceRow {
  task: string;
  code: string;
  refId: string;
  status: string;
  statusTone: 'emerald' | 'blue' | 'amber' | 'slate';
}

export interface ServiceWorkspaceConfig {
  imageSrc?: string;
  imageAlt?: string;
  workspaceName: string;
  domainPath: string;
  badgeText: string;
  categoryLabel: string;
  panelTitle: string;
  panelSubtitle: string;
  progressLabel: string;
  progressPercent: number;
  progressRight: string;
  rows: WorkspaceRow[];
  footerNote: string;
  sidebarGroupTitle: string;
  sidebarItems: string[];
  backdropTone: 'ice' | 'azure' | 'teal' | 'lavender-mist' | 'warm-slate';
}

const BACKDROP_STYLES: Record<ServiceWorkspaceConfig['backdropTone'], string> = {
  ice: 'radial-gradient(ellipse 75% 65% at 15% 18%, rgba(56, 189, 248, 0.25), transparent 68%), radial-gradient(ellipse 65% 55% at 85% 24%, rgba(255, 255, 255, 0.7), transparent 65%), linear-gradient(135deg, #CBE0EC 0%, #DFECF2 54%, #C7DAE6 100%)',
  azure:
    'radial-gradient(ellipse 75% 65% at 22% 20%, rgba(37, 99, 235, 0.2), transparent 68%), radial-gradient(ellipse 65% 55% at 85% 80%, rgba(213, 155, 107, 0.25), transparent 65%), linear-gradient(135deg, #C7DCEE 0%, #E1ECF4 52%, #DFDBD4 100%)',
  teal: 'radial-gradient(ellipse 75% 65% at 18% 22%, rgba(6, 182, 212, 0.22), transparent 68%), radial-gradient(ellipse 65% 55% at 80% 18%, rgba(255, 255, 255, 0.7), transparent 65%), linear-gradient(135deg, #C9DFE4 0%, #E0ECEE 55%, #CEDEE3 100%)',
  'lavender-mist':
    'radial-gradient(ellipse 75% 65% at 20% 18%, rgba(56, 189, 248, 0.2), transparent 68%), radial-gradient(ellipse 65% 55% at 84% 75%, rgba(213, 155, 107, 0.18), transparent 65%), linear-gradient(135deg, #CFDCEB 0%, #E4ECF6 55%, #D5E2EE 100%)',
  'warm-slate':
    'radial-gradient(ellipse 75% 65% at 18% 20%, rgba(213, 155, 107, 0.22), transparent 68%), radial-gradient(ellipse 65% 55% at 85% 25%, rgba(56, 189, 248, 0.22), transparent 68%), linear-gradient(135deg, #CFDCE5 0%, #E4EAEE 54%, #DDD8CF 100%)',
};

const STATUS_BADGE_CLASS: Record<WorkspaceRow['statusTone'], string> = {
  emerald: 'bg-emerald-500/12 text-emerald-700 ring-1 ring-emerald-500/20',
  blue: 'bg-sky-500/12 text-[#0284C7] ring-1 ring-sky-500/25',
  amber: 'bg-amber-500/14 text-amber-800 ring-1 ring-amber-500/25',
  slate: 'bg-slate-200/80 text-slate-600 ring-1 ring-slate-300/60',
};

export function ServicesSpotlightVisual({ config }: { config: ServiceWorkspaceConfig }) {
  if (config.imageSrc) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-slate-100 ring-1 ring-[#0A1128]/[0.10] shadow-[0_22px_54px_-16px_rgba(10,17,40,0.18)] select-none">
        <img
          src={config.imageSrc}
          alt={config.imageAlt ?? config.panelTitle}
          draggable={false}
          className="h-full w-full origin-[97%_45%] scale-[1.34] object-cover object-right transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.37]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] ring-1 ring-[#0A1128]/[0.08] select-none"
      style={{ background: BACKDROP_STYLES[config.backdropTone] }}
    >
      {/* Subtle organic canvas grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: 'radial-gradient(rgba(10, 17, 40, 0.75) 0.65px, transparent 0.65px)',
          backgroundSize: '4px 4px',
        }}
      />

      {/* Inset Application Window overflowing subtly toward bottom-right */}
      <div className="relative flex h-full w-full items-stretch pl-5 pt-5 sm:pl-9 sm:pt-8 lg:pl-10 lg:pt-9">
        <div className="grid h-full w-full grid-cols-12 overflow-hidden rounded-tl-[10px] border-l border-t border-black/[0.08] bg-white shadow-[0_24px_60px_-14px_rgba(10,17,40,0.24)]">
          {/* Left Compact Workspace Sidebar */}
          <div className="hidden flex-col border-r border-slate-200/85 bg-[#FAFBFD] px-3 py-3 sm:col-span-4 sm:flex md:col-span-3">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#0A1128]">
              <span className="flex items-center gap-1.5 truncate">
                <span className="inline-block h-2 w-2 rounded-xs bg-gradient-to-br from-[#38BDF8] to-[#2563EB]" />
                <span className="truncate">{config.workspaceName}</span>
              </span>
              <Search className="h-3 w-3 shrink-0 text-slate-400" />
            </div>

            <div className="mt-2.5 flex items-center gap-1.5 rounded-[5px] border border-slate-200/90 bg-white px-2 py-1 text-[9.5px] font-medium text-[#0A1128] shadow-2xs">
              <Plus className="h-2.5 w-2.5 text-slate-500" />
              <span className="truncate">New workflow</span>
            </div>

            <div className="mt-3 space-y-1 text-[9px] text-slate-600">
              <div className="flex items-center gap-1.5 rounded px-1.5 py-0.5 bg-slate-100/85 font-medium text-[#0A1128]">
                <LayoutGrid className="h-2.5 w-2.5 text-[#0284C7]" />
                <span>Automations</span>
              </div>
              <div className="flex items-center gap-1.5 rounded px-1.5 py-0.5">
                <ShieldCheck className="h-2.5 w-2.5 text-slate-400" />
                <span>Governance</span>
              </div>
              <div className="flex items-center gap-1.5 rounded px-1.5 py-0.5">
                <Activity className="h-2.5 w-2.5 text-slate-400" />
                <span>Telemetry</span>
              </div>
              <div className="flex items-center gap-1.5 rounded px-1.5 py-0.5">
                <FolderKanban className="h-2.5 w-2.5 text-slate-400" />
                <span>Architecture</span>
              </div>
              <div className="flex items-center gap-1.5 rounded px-1.5 py-0.5">
                <Settings2 className="h-2.5 w-2.5 text-slate-400" />
                <span>Customize</span>
              </div>
              <div className="flex items-center justify-between px-1.5 py-0.5 text-slate-400">
                <span className="flex items-center gap-1.5">
                  <MoreHorizontal className="h-2.5 w-2.5" />
                  <span>More</span>
                </span>
                <ChevronRight className="h-2.5 w-2.5" />
              </div>
            </div>

            <div className="mt-auto border-t border-slate-200/75 pt-2.5">
              <div className="text-[8px] font-medium text-slate-400">
                {config.sidebarGroupTitle}
              </div>
              <div className="mt-1 space-y-1 text-[8.5px] text-slate-600">
                {config.sidebarItems.map((item) => (
                  <div key={item} className="flex items-center gap-1.5 truncate">
                    <Bot className="h-2.5 w-2.5 shrink-0 text-slate-400" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Workspace Canvas */}
          <div className="col-span-12 flex flex-col bg-white p-3.5 sm:col-span-8 sm:p-4 md:col-span-9">
            {/* Breadcrumb Header */}
            <div className="flex items-center justify-between gap-2 text-[9.5px]">
              <div className="flex items-center gap-1 truncate text-slate-400">
                <span>{config.domainPath}</span>
                <span>/</span>
                <span className="truncate font-semibold text-[#0A1128]">
                  {config.panelTitle}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[#E0F2FE] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#0284C7]">
                <Users className="h-2.5 w-2.5" />
                {config.badgeText}
              </span>
            </div>

            {/* Section Title + Progress */}
            <div className="mt-3">
              <div className="text-[8.5px] font-medium text-slate-400">
                {config.categoryLabel}
              </div>
              <div className="mt-0.5 font-display text-[13px] font-bold tracking-tight text-[#0A1128] sm:text-[14px]">
                {config.panelTitle}
              </div>
              <div className="text-[9px] text-slate-500">{config.panelSubtitle}</div>

              <div className="mt-2.5 flex items-center gap-2.5 text-[8.5px]">
                <span className="shrink-0 font-semibold text-[#0A1128]">
                  {config.progressLabel}
                </span>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${config.progressPercent}%`,
                      background:
                        'linear-gradient(90deg, #2563EB 0%, #38BDF8 72%, #D59B6B 100%)',
                    }}
                  />
                </div>
                <span className="hidden shrink-0 text-slate-400 sm:inline">
                  {config.progressRight}
                </span>
              </div>
            </div>

            {/* Clean Structured Pipeline Table */}
            <div className="mt-3 overflow-hidden rounded-[6px] border border-slate-200/90">
              <div className="grid grid-cols-12 border-b border-slate-200/80 bg-[#F8FAFC] px-2.5 py-1.5 text-[8px] font-medium text-slate-400">
                <span className="col-span-7">Capability stream</span>
                <span className="col-span-2 text-right">Track</span>
                <span className="col-span-3 text-right">Status</span>
              </div>

              <div className="divide-y divide-slate-100 text-[8.5px] sm:text-[9px]">
                {config.rows.map((row) => (
                  <div
                    key={row.code}
                    className="grid grid-cols-12 items-center px-2.5 py-1.5"
                  >
                    <span className="col-span-7 truncate pr-2 font-medium text-[#0A1128]">
                      {row.task}
                    </span>
                    <span className="col-span-2 text-right font-mono text-[8px] text-[#0284C7]">
                      {row.code}
                    </span>
                    <span className="col-span-3 flex justify-end">
                      <span
                        className={`inline-flex items-center rounded px-1.5 py-0.5 text-[8px] font-semibold ${STATUS_BADGE_CLASS[row.statusTone]}`}
                      >
                        {row.status}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2.5 text-[8px] text-slate-400">{config.footerNote}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
