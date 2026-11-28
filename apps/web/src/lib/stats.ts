import { z } from "zod";
import { ApiError } from "./api";
import { ownerHeaders } from "./owner";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const Stats = z.object({
  total: z.number(),
  averageScore: z.number().nullable(),
  bestScore: z.number().nullable(),
  trend: z.array(
    z.object({ date: z.string(), average: z.number(), count: z.number() }),
  ),
  dimensions: z.array(z.object({ name: z.string(), average: z.number() })),
  techniques: z.array(
    z.object({ title: z.string(), source: z.string(), count: z.number() }),
  ),
  tasks: z.array(z.object({ task: z.string(), count: z.number() })),
});
export type Stats = z.infer<typeof Stats>;

export async function getStats(): Promise<Stats> {
  const res = await fetch(`${API_URL}/api/stats`, { headers: ownerHeaders() });
  if (!res.ok) {
    throw new ApiError(`Stats failed with status ${res.status}`, res.status);
  }
  return Stats.parse(await res.json());
}
