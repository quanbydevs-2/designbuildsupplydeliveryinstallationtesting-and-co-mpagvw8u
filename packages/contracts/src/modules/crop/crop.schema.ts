import { z } from "zod"

export const cropSchema = z.object({
  id: z.number(),
  cropName: z.string(),
  variety: z.string().optional(),
  season: z.string(),
  areaPlanted: z.number(),
  plantingDate: z.date(),
  expectedHarvest: z.date().optional(),
  farmerId: z.number(),
  status: z.string().default("active"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

export type Crop = z.infer<typeof cropSchema>