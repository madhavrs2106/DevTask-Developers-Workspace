import { UseQueryResult } from "@tanstack/react-query";
import { cn } from "../../lib/utils";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Separator } from "../../components/ui/Separator";
import { Label } from "../../components/ui/Label";
import { Card } from "../../components/dashboard/StatCard";
import { TrendingUp, TrendingDown } from "lucide-react";

export function ManualTimeTrackingPage() {
  return (
    <div className="p-6">
      <h2 className="mb-4 text-xl font-bold text-white">Manual Time Tracking</h2>
      <Card className="p-4">
        <form className="grid gap-4">
          <div>
            <Label>Task</Label>
            <Select
              className="my-2"
              placeholder="Select a task"
              onValueChange={({ value }) => console.log("Selected:", value)}
            >
              <option value="">No task selected</option>
              {/* Options will be populated dynamically */}
            </Select>
          </div>
          <div>
            <Label>Hours spent</Label>
            <Input
              type="number"
              placeholder="e.g., 2.5"
              className="my-2"
            />
          </div>
          <div>
            <Label>Date</Label>
            <Input
              type="date"
              className="my-2"
            />
          </div>
          <Button type="submit" className="mt-4">
            <TrendingUp size={14} /> Log Time
          </Button>
        </form>
      </Card>
    </div>
  );
}