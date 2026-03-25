import React, { type FC, useState } from 'react';
import { Card } from '../shadcdn/card';
import type { AsArgumentsProps, ComponentConfigT } from '@/app/lib/types';
import { registerComponent } from '@/app/lib/components/registry';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  ListChecks,
} from 'lucide-react';

const config: ComponentConfigT = {
  type: 'component',
  isStreaming: true,
  componentName: 'TrackPlan',
  name: 'TrackPlan',
  isStrictSchema: true,
  description:
    'Renders a structured implementation plan with phases, tasks, sub-tasks, and status markers. Use to display track plans, specifications, or implementation roadmaps in the SDD Conductor workflow.',
  parameters: {
    type: 'object',
    properties: {
      trackId: {
        type: 'string',
        description: 'The track identifier (e.g., "auth_20260115")',
      },
      trackDescription: {
        type: 'string',
        description: 'Human-readable description of the track',
      },
      trackType: {
        type: 'string',
        description: 'Type of track: feature, bug, chore, refactor',
      },
      phases: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            name: {
              type: 'string',
              description: 'Phase name',
            },
            checkpoint: {
              type: 'string',
              description: 'Checkpoint commit SHA if phase is complete',
            },
            tasks: {
              type: 'array',
              items: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  name: {
                    type: 'string',
                    description: 'Task description',
                  },
                  status: {
                    type: 'string',
                    description: 'Task status: pending, in_progress, or completed',
                  },
                  sha: {
                    type: 'string',
                    description: 'Commit SHA if task is completed',
                  },
                  subtasks: {
                    type: 'array',
                    items: {
                      type: 'object',
                      additionalProperties: false,
                      properties: {
                        name: { type: 'string' },
                        status: { type: 'string' },
                      },
                      required: ['name', 'status'],
                    },
                  },
                },
                required: ['name', 'status'],
              },
            },
          },
          required: ['name', 'tasks'],
        },
        description: 'Array of phases, each containing tasks and optional sub-tasks',
      },
    },
    additionalProperties: false,
    required: ['trackDescription', 'phases'],
  },
};

type SubTask = {
  name: string;
  status: string;
};

type Task = {
  name: string;
  status: string;
  sha?: string;
  subtasks?: SubTask[];
};

type Phase = {
  name: string;
  checkpoint?: string;
  tasks: Task[];
};

type TrackPlanProps = {
  trackId?: string;
  trackDescription: string;
  trackType?: string;
  phases: Phase[];
};

type Props = AsArgumentsProps<TrackPlanProps>;

function getStatusIcon(status: string) {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />;
    case 'in_progress':
      return <Clock className="h-4 w-4 text-amber-400 shrink-0 animate-pulse" />;
    default:
      return <Circle className="h-4 w-4 text-muted-foreground/40 shrink-0" />;
  }
}

function getPhaseStatus(tasks: Task[]): string {
  if (tasks.length === 0) return 'pending';
  const allDone = tasks.every((t) => t.status === 'completed');
  const anyInProgress = tasks.some((t) => t.status === 'in_progress' || t.status === 'completed');
  if (allDone) return 'completed';
  if (anyInProgress) return 'in_progress';
  return 'pending';
}

function getPhaseProgress(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  return Math.round((completed / tasks.length) * 100);
}

function getTypeBadgeColor(type?: string): string {
  switch (type?.toLowerCase()) {
    case 'feature':
      return 'bg-sky-500/15 text-sky-400 border-sky-500/20';
    case 'bug':
      return 'bg-rose-500/15 text-rose-400 border-rose-500/20';
    case 'chore':
      return 'bg-violet-500/15 text-violet-400 border-violet-500/20';
    case 'refactor':
      return 'bg-amber-500/15 text-amber-400 border-amber-500/20';
    default:
      return 'bg-muted text-muted-foreground border-border';
  }
}

const PhaseBlock: FC<{ phase: Phase; index: number }> = ({ phase, index }) => {
  const [expanded, setExpanded] = useState(true);
  const status = getPhaseStatus(phase.tasks);
  const progress = getPhaseProgress(phase.tasks);
  const completedCount = phase.tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className="border border-border/50 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
      >
        {expanded ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
        )}
        {getStatusIcon(status)}
        <span className="text-sm font-semibold text-foreground flex-1">
          Phase {index + 1}: {phase.name}
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {completedCount}/{phase.tasks.length}
        </span>
        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-400 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        {phase.checkpoint && (
          <code className="text-[10px] text-muted-foreground/60 font-mono">{phase.checkpoint}</code>
        )}
      </button>
      {expanded && (
        <div className="px-4 py-2 space-y-1">
          {phase.tasks.map((task, taskIdx) => (
            <div key={taskIdx}>
              <div className="flex items-start gap-2.5 py-1.5 pl-2">
                {getStatusIcon(task.status)}
                <span
                  className={`text-sm flex-1 ${task.status === 'completed' ? 'text-muted-foreground line-through decoration-muted-foreground/30' : 'text-foreground'}`}
                >
                  {task.name}
                </span>
                {task.sha && (
                  <code className="text-[10px] text-emerald-400/70 font-mono shrink-0">
                    {task.sha}
                  </code>
                )}
              </div>
              {task.subtasks && task.subtasks.length > 0 && (
                <div className="ml-8 space-y-0.5 pb-1">
                  {task.subtasks.map((sub, subIdx) => (
                    <div key={subIdx} className="flex items-center gap-2 py-0.5">
                      {getStatusIcon(sub.status)}
                      <span
                        className={`text-xs ${sub.status === 'completed' ? 'text-muted-foreground line-through decoration-muted-foreground/30' : 'text-muted-foreground'}`}
                      >
                        {sub.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const TrackPlanComponent: FC<Props> = ({ argumentsProps }) => {
  const { trackId, trackDescription, trackType, phases = [] } = argumentsProps;

  const totalTasks = phases.reduce((sum, p) => sum + p.tasks.length, 0);
  const completedTasks = phases.reduce(
    (sum, p) => sum + p.tasks.filter((t) => t.status === 'completed').length,
    0,
  );
  const overallProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <Card className="w-full overflow-hidden border-border/50">
      <div className="px-5 py-4 border-b border-border/30">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <ListChecks className="h-5 w-5 text-foreground shrink-0" />
            <h3 className="text-base font-bold text-foreground truncate">{trackDescription}</h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {trackType && (
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium uppercase tracking-wider border ${getTypeBadgeColor(trackType)}`}
              >
                {trackType}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3">
          {trackId && (
            <span className="text-xs text-muted-foreground font-mono">{trackId}</span>
          )}
          <div className="flex items-center gap-2 flex-1">
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all duration-700"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            <span className="text-xs font-medium text-muted-foreground tabular-nums">
              {completedTasks}/{totalTasks} ({overallProgress}%)
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3 pb-12">
        {phases.length === 0 ? (
          <div className="flex items-center justify-center py-8 text-muted-foreground text-sm">
            <FileText className="h-4 w-4 mr-2" />
            No phases defined yet
          </div>
        ) : (
          phases.map((phase, idx) => <PhaseBlock key={idx} phase={phase} index={idx} />)
        )}
      </div>
    </Card>
  );
};

export default registerComponent(config)(function TrackPlan(props: Props) {
  return <TrackPlanComponent {...props} />;
});
