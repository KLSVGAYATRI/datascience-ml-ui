import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { TimelineData } from "../models/timelineProps";

export function CustomTimeline() {
  return (
    <div className="min-h-screen w-full">
      <div className="w-full">
        <Timeline data={TimelineData} />
      </div>
    </div>
  );
}

export default CustomTimeline;
