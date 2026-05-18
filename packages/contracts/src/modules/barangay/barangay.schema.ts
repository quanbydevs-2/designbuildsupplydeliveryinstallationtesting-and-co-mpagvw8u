import { z } from "zod"

export const barangaySchema = z.object({
  id: z.number(),
  barangayName: z.string(),
  captain: z.string(),
  totalArea: z.number().optional(),
  agriculturalArea: z.number().optional(),
  population: z.number().optional(),
  farmerCount: z.number().optional(),
  status: z.string().default("active"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

export type Barangay = z.infer<typeof barangaySchema>