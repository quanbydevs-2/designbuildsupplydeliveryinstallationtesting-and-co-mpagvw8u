import { oc } from "@orpc/contract"
import { barangaySchema } from "./barangay.schema.js"
import { z } from "zod"

export const barangayContract = oc.router({
  list: oc.input(z.object({ search: z.string().optional(), status: z.string().optional(), page: z.number().default(1), limit: z.number().default(20) })).output(z.object({ data: z.array(barangaySchema), total: z.number() })),
  getById: oc.input(z.object({ id: z.number() })).output(barangaySchema),
  create: oc.input(barangaySchema.omit({ id: true, createdAt: true, updatedAt: true })).output(barangaySchema),
  update: oc.input(z.object({ id: z.number() }).merge(barangaySchema.partial())).output(barangaySchema),
  delete: oc.input(z.object({ id: z.number() })).output(z.object({ success: z.boolean() })),
})