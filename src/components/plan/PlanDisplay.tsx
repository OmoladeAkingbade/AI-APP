import { Dumbbell } from "lucide-react";
import type { DaySchedule } from "../../types";
import { Card } from "../ui/Card";

interface PlanDisplayProps {
    weeklySchedule: DaySchedule[];
}

function DayCard({ schedule }: { schedule: DaySchedule }) {
    return (
        <Card variant="bordered" className="mb-4 overflow-hidden" >

            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="text-lg font-semibold">{schedule.day}</h3>
                    <p className="text-sm text-[var(--color-accent)]">{schedule.focus}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
                    <Dumbbell className="w-4 h-4" />
                    <span>{schedule.exercises.length} exercises</span>
                </div>
            </div>

            <div className="overflow-x-auto mx-6 px-6">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-xs text-[var(--color-muted)] uppercase border-b tracking-wider">
                            <th className="text-left py-2 pr-4 font-medium">Exercise</th>
                            <th className="py-2 pr-4 font-medium">Sets x Reps</th>
                            <th className="py-2 pr-4 font-medium">RPE</th>
                        </tr>
                    </thead>

                    <tbody>
                        {schedule.exercises.map((exercise, key) => (
                            // <tr key={key}>
                            <div>{exercise.name}</div>
                            // </tr>
                        ))}
                    </tbody>
                </table>
            </div>


        </Card >
    );
}

export function PlanDisplay({ weeklySchedule }: PlanDisplayProps) {
    return (
        <div>
            {weeklySchedule.map((schedule, key) => (
                <DayCard key={key} schedule={schedule} />
            ))}
        </div>
    )
}