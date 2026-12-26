"use client";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { ColumnDef, Column } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, Info } from "lucide-react";
import { useId, useState } from "react";
import Claude from "@lobehub/icons/es/Claude";
import DeepSeek from "@lobehub/icons/es/DeepSeek";
import ZAI from "@lobehub/icons/es/ZAI";
import OpenAI from "@lobehub/icons/es/OpenAI";
import Kimi from "@lobehub/icons/es/Kimi";
import {
  formatTokenCount,
  parseTokenCount,
  RankedRunEntry,
} from "@/lib/leaderboard-data";

function BestInColumn({ value, isBest }: { value: string; isBest: boolean }) {
  if (isBest) {
    return (
      <span className="font-bold underline decoration-2 underline-offset-4">
        {value}
      </span>
    );
  }
  return <span>{value}</span>;
}

function SortableHeader({
  column,
  label,
  tooltip,
}: {
  column: Column<RankedRunEntry, unknown>;
  label: string;
  tooltip?: string;
}) {
  const sorted = column.getIsSorted();
  const icon =
    sorted === "asc" ? (
      <ArrowUp className="ml-1 inline size-3" />
    ) : sorted === "desc" ? (
      <ArrowDown className="ml-1 inline size-3" />
    ) : (
      <ArrowUpDown className="ml-1 inline size-3 opacity-40" />
    );

  const button = (
    <button
      className="cursor-pointer whitespace-nowrap opacity-80 transition-opacity select-none hover:opacity-100"
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {label}
      {icon}
    </button>
  );

  if (!tooltip) return button;

  return (
    <HoverCard openDelay={0} closeDelay={0}>
      <HoverCardTrigger asChild>{button}</HoverCardTrigger>
      <HoverCardContent className="animate-none font-mono text-sm/relaxed">
        {tooltip}
      </HoverCardContent>
    </HoverCard>
  );
}

import { RANK_COLORS } from "@/lib/constants";

function ModelIcon({ model }: { model: string }) {
  const lower = model.toLowerCase();
  if (lower.includes("claude") || lower.includes("sonnet"))
    return <Claude.Avatar size={28} />;
  if (lower.includes("gpt") || lower.includes("codex"))
    return <OpenAI.Avatar size={28} background="#fff" color="#000" />;
  if (lower.includes("kimi")) return <Kimi.Avatar size={28} />;
  if (lower.includes("deepseek")) return <DeepSeek.Avatar size={28} />;
  if (lower.includes("glm")) return <ZAI.Avatar size={28} />;
  return null;
}

function ModelCell({ entry }: { entry: RankedRunEntry }) {
  const noteId = useId();
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <div className="rounded-full border bg-white">
        <ModelIcon model={entry.model} />
      </div>
      <span>{entry.model}</span>
      {entry.modelNote && (
        <HoverCard
          open={noteOpen}
          onOpenChange={setNoteOpen}
          openDelay={0}
          closeDelay={0}
        >
          <HoverCardTrigger asChild>
            <button
              type="button"
              aria-label={`Reasoning effort for ${entry.agent}`}
              aria-describedby={noteId}
              onClick={() => setNoteOpen(true)}
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex size-5 shrink-0 cursor-help items-center justify-center rounded-sm focus-visible:ring-2 focus-visible:outline-none"
            >
              <Info className="size-4" aria-hidden="true" />
            </button>
          </HoverCardTrigger>
          <HoverCardContent
            id={noteId}
            role="tooltip"
            className="animate-none font-mono text-sm/relaxed"
            style={{ width: "20rem", maxWidth: "calc(100vw - 2rem)" }}
          >
            {entry.modelNote}
          </HoverCardContent>
        </HoverCard>
      )}
    </div>
  );
}

export const runColumns: ColumnDef<RankedRunEntry>[] = [
  {
    id: "rank",
    accessorKey: "rank",
    header: ({ column }) => (
      <SortableHeader
        column={column}
        label="Rank"
        tooltip="Ranked by end-to-end (E2E) success rate, then lower mean time-to-mitigate (TTM), then lower mean time-to-diagnose (TTD), within the current filter."
      />
    ),
    cell: ({ row }) => {
      const rank = row.original.rank;
      if (rank <= 3) {
        return (
          <div className="flex justify-center">
            <span
              className="inline-flex size-7 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: RANK_COLORS[rank - 1] }}
            >
              {rank}
            </span>
          </div>
        );
      }
      return <div className="text-muted-foreground text-center">{rank}</div>;
    },
  },
  {
    accessorKey: "agent",
    header: ({ column }) => <SortableHeader column={column} label="Agent" />,
    cell: ({ row }) => {
      const { agent, thirdParty } = row.original;
      if (!thirdParty) return <span>{agent}</span>;

      const label = (
        <>
          <span className="underline-offset-4 group-hover:underline group-focus-visible:underline">
            {agent}
          </span>
          <sup
            className="ml-0.5 text-xs"
            aria-label="Third-party submission, verified by SREGym"
          >
            *
          </sup>
        </>
      );

      if (!thirdParty.website) return <span>{label}</span>;

      return (
        <a
          href={thirdParty.website}
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          {label}
        </a>
      );
    },
  },
  {
    accessorKey: "model",
    header: ({ column }) => <SortableHeader column={column} label="Model" />,
    cell: ({ row }) => <ModelCell entry={row.original} />,
  },
  {
    accessorKey: "noise",
    header: () => (
      <HoverCard openDelay={0} closeDelay={0}>
        <HoverCardTrigger asChild>
          <span className="cursor-help opacity-80 transition-opacity hover:opacity-100">
            Noise
          </span>
        </HoverCardTrigger>
        <HoverCardContent className="animate-none font-mono text-sm/relaxed">
          Whether transient disturbances (e.g., a pod crashing and
          self-recovering) were injected alongside the target fault.
        </HoverCardContent>
      </HoverCard>
    ),
    cell: ({ row }) => (row.original.noise ? "Yes" : "No"),
  },
  {
    id: "diagPct",
    accessorKey: "diagPct",
    header: ({ column }) => (
      <SortableHeader
        column={column}
        label="Diag. (%)"
        tooltip="Diagnosis success rate: whether the agent correctly identifies the root cause, scored via LLM-as-a-Judge with a threshold of 0.7."
      />
    ),
    cell: ({ row, table }) => {
      const val = row.original.diagPct;
      const best = Math.max(
        ...table.getRowModel().rows.map((r) => r.original.diagPct),
      );
      return <BestInColumn value={val.toFixed(1)} isBest={val === best} />;
    },
  },
  {
    id: "mitPct",
    accessorKey: "mitPct",
    header: ({ column }) => (
      <SortableHeader
        column={column}
        label="Mit. (%)"
        tooltip="Mitigation success rate: whether the agent successfully mitigated the incident, verified by the mitigation oracle."
      />
    ),
    cell: ({ row, table }) => {
      const val = row.original.mitPct;
      const best = Math.max(
        ...table.getRowModel().rows.map((r) => r.original.mitPct),
      );
      return <BestInColumn value={val.toFixed(1)} isBest={val === best} />;
    },
  },
  {
    id: "e2ePct",
    accessorKey: "e2ePct",
    header: ({ column }) => (
      <SortableHeader
        column={column}
        label="E2E (%)"
        tooltip="End-to-end success: requires both correct diagnosis and correct mitigation on the same run."
      />
    ),
    cell: ({ row, table }) => {
      const val = row.original.e2ePct;
      const best = Math.max(
        ...table.getRowModel().rows.map((r) => r.original.e2ePct),
      );
      return <BestInColumn value={val.toFixed(1)} isBest={val === best} />;
    },
  },
  {
    id: "ttdSeconds",
    accessorKey: "ttdSeconds",
    header: ({ column }) => (
      <SortableHeader
        column={column}
        label="TTD (s)"
        tooltip="Time-to-diagnose: mean seconds to produce a diagnosis."
      />
    ),
    cell: ({ row, table }) => {
      const val = row.original.ttdSeconds;
      const best = Math.min(
        ...table.getRowModel().rows.map((r) => r.original.ttdSeconds),
      );
      return <BestInColumn value={val.toFixed(1)} isBest={val === best} />;
    },
  },
  {
    id: "ttmSeconds",
    accessorKey: "ttmSeconds",
    header: ({ column }) => (
      <SortableHeader
        column={column}
        label="TTM (s)"
        tooltip="Time-to-mitigate: mean seconds to mitigate the incident."
      />
    ),
    cell: ({ row, table }) => {
      const val = row.original.ttmSeconds;
      const best = Math.min(
        ...table.getRowModel().rows.map((r) => r.original.ttmSeconds),
      );
      return <BestInColumn value={val.toFixed(1)} isBest={val === best} />;
    },
  },
  {
    accessorKey: "tokens",
    sortingFn: (a, b) =>
      parseTokenCount(a.original.tokens) - parseTokenCount(b.original.tokens),
    cell: ({ row }) => (
      <span
        title={parseTokenCount(row.original.tokens).toLocaleString("en-US")}
      >
        {formatTokenCount(row.original.tokens)}
      </span>
    ),
    header: ({ column }) => (
      <SortableHeader
        column={column}
        label="Tokens"
        tooltip="Average input + output tokens per run, including cached input tokens."
      />
    ),
  },
];
