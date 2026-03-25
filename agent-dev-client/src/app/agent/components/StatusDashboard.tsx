import React, { type FC } from 'react';
import { Card } from '../shadcdn/card';
import type { AsArgumentsProps, ComponentConfigT } from '@/app/lib/types';
import { registerComponent } from '@/app/lib/components/registry';
import {
  CheckCircle2,
  Circle,
  Clock,
  BarChart3,
  AlertTriangle,
  ArrowRight,
  Layers,
  ListTodo,
  GitBranch,
} from 'lucide-react';

const config: ComponentConfigT = {
  type: 'component',
  isStreaming: true,
  componentName: 'StatusDashboard',
  name: 'StatusDashboard',
  isStrictSchema: true,
  description:
    'Displays a project-wide status overview with track progress, metrics, and current state. Use to show Conductor project status, track summaries, or progress dashboards.',
  parameters: {
    type: 'object',
    properties: {
      projectStatus: {
        type: 'string',
        description: 'Overall project status: On Track, Behind Schedule, or Blocked',
      },
      currentTask: {
        type: 'string',
        description: 'Description of the currently active task',
      },
      currentPhase: {
        type: 'string',
        description: 'Name of the current phase',
      },
      nextAction: {
        type: 'string',
        description: 'Next pending action needed',
      },
      blockers: {
        type: 'string',
        description: 'Any blockers or impediments (empty if none)',
      },
      totalPhases: {
        type: 'number',
        description: 'Total number of phases across all tracks',
      },
      totalTasks: {
        type: 'number',
        description: 'Total number of tasks',
      },
      completedTasks: {
        type: 'number',
        description: 'Number of completed tasks',
      },
      inProgressTasks: {
        type: 'number',
        description: 'Number of in-progress tasks',
      },
      pendingTasks: {
        type: 'number',
        description: 'Number of pending tasks',
      },
      tracks: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            name: { type: 'string', description: 'Track description' },
            status: {
              type: 'string',
              description: 'Track status: pending, in_progress, completed',
            },
            totalTasks: { type: 'number' },
            completedTasks: { type: 'number' },
          },
          required: ['name', 'status'],
        },
        description: 'Array of track summaries',
      },
    },
    additionalProperties: false,
    required: ['projectStatus', 'totalTasks', 'completedTasks', 'tracks'],
  },
};

type TrackSummary = {
  name: string;
  status: string;
  totalTasks?: number;
  completedTasks?: number;
};

type StatusDashboardProps = {
  projectStatus: string;
  currentTask?: string;
  currentPhase?: string;
  nextAction?: string;
  blockers?: string;
  totalPhases?: number;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks?: number;
  pendingTasks?: number;
  tracks: TrackSummary[];
};

type Props = AsArgumentsProps<StatusDashboardProps>;

function getStatusColor(status: string): string {
  const s = status.toLowerCase();
  if (s.includes('on track') || s === 'completed') return 'text-emerald-400';
  if (s.includes('behind') || s.includes('blocked') || s === 'blocked') return 'text-rose-400';
  return 'text-amber-400';
}

function getStatusBg(status: string): string {
  const s = status.toLowerCase();
  if (s.includes('on track') || s === 'completed') return 'bg-emerald-400/10 border-emerald-400/20';
  if (s.includes('behind') || s.includes('blocked') || s === 'blocked')
    return 'bg-rose-400/10 border-rose-400/20';
  return 'bg-amber-400/10 border-amber-400/20';
}

function getTrackIcon(status: string) {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />;
    case 'in_progress':
      return <Clock className="h-3.5 w-3.5 text-amber-400" />;
    default:
      return <Circle className="h-3.5 w-3.5 text-muted-foreground/40" />;
  }
}

const MetricCard: FC<{
  icon: React.ReactNode;
  label: string;
  value: string | number;
  accent?: string;
}> = ({ icon, label, value, accent }) => (
  <div className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-muted/20 border border-border/30 min-w-0">
    <div className="text-muted-foreground">{icon}</div>
    <span className={`text-xl font-bold tabular-nums ${accent || 'text-foreground'}`}>{value}</span>
    <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
      {label}
    </span>
  </div>
);

const StatusDashboardComponent: FC<Props> = ({ argumentsProps }) => {
  const {
    projectStatus,
    currentTask,
    currentPhase,
    nextAction,
    blockers,
    totalPhases = 0,
    totalTasks,
    completedTasks,
    inProgressTasks = 0,
    pendingTasks = 0,
    tracks = [],
  } = argumentsProps;

  const overallProgress =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <Card className="w-full overflow-hidden border-border/50">
      <div className="px-5 py-4 border-b border-border/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="h-5 w-5 text-foreground" />
            <h3 className="text-base font-bold text-foreground">Project Status</h3>
          </div>
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBg(projectStatus)}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${getStatusColor(projectStatus)} bg-current`} />
            <span className={getStatusColor(projectStatus)}>{projectStatus}</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-700"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          <span className="text-xs font-medium text-muted-foreground tabular-nums min-w-[4rem] text-right">
            {overallProgress}% done
          </span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <MetricCard
            icon={<Layers className="h-4 w-4" />}
            label="Phases"
            value={totalPhases}
          />
          <MetricCard
            icon={<CheckCircle2 className="h-4 w-4" />}
            label="Done"
            value={completedTasks}
            accent="text-emerald-400"
          />
          <MetricCard
            icon={<Clock className="h-4 w-4" />}
            label="Active"
            value={inProgressTasks}
            accent="text-amber-400"
          />
          <MetricCard
            icon={<ListTodo className="h-4 w-4" />}
            label="Pending"
            value={pendingTasks}
          />
        </div>

        {(currentPhase || currentTask) && (
          <div className="rounded-lg bg-amber-400/5 border border-amber-400/15 px-4 py-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                Currently Active
              </span>
            </div>
            {currentPhase && (
              <p className="text-sm text-foreground font-medium">{currentPhase}</p>
            )}
            {currentTask && (
              <p className="text-sm text-muted-foreground mt-0.5">{currentTask}</p>
            )}
          </div>
        )}

        {nextAction && (
          <div className="flex items-start gap-2.5 px-4 py-2.5 rounded-lg bg-muted/20 border border-border/30">
            <ArrowRight className="h-3.5 w-3.5 text-sky-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-[10px] text-sky-400 uppercase tracking-wider font-semibold">
                Next Up
              </span>
              <p className="text-sm text-foreground">{nextAction}</p>
            </div>
          </div>
        )}

        {blockers && blockers.trim() !== '' && (
          <div className="flex items-start gap-2.5 px-4 py-2.5 rounded-lg bg-rose-400/5 border border-rose-400/15">
            <AlertTriangle className="h-3.5 w-3.5 text-rose-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-[10px] text-rose-400 uppercase tracking-wider font-semibold">
                Blockers
              </span>
              <p className="text-sm text-foreground">{blockers}</p>
            </div>
          </div>
        )}

        {tracks.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 px-1">
              <GitBranch className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Tracks
              </span>
            </div>
            {tracks.map((track, idx) => {
              const trackProgress =
                track.totalTasks && track.totalTasks > 0
                  ? Math.round(((track.completedTasks || 0) / track.totalTasks) * 100)
                  : 0;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-muted/15 border border-border/20"
                >
                  {getTrackIcon(track.status)}
                  <span className="text-sm text-foreground flex-1 truncate">{track.name}</span>
                  {track.totalTasks != null && (
                    <>
                      <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-400 rounded-full"
                          style={{ width: `${trackProgress}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground tabular-nums w-8 text-right">
                        {trackProgress}%
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="pb-12" />
    </Card>
  );
};

export default registerComponent(config)(function StatusDashboard(props: Props) {
  return <StatusDashboardComponent {...props} />;
});
