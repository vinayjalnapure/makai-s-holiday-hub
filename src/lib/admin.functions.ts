import { createServerFn } from "@tanstack/react-start";
import { useSession } from "@tanstack/react-start/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";

type AdminSession = { unlocked?: boolean };

function sessionConfig() {
  return {
    password: process.env.ADMIN_SESSION_SECRET!,
    name: "makai-admin",
    maxAge: 60 * 60 * 8,
    cookie: { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/" },
  };
}

function pwMatches(input: string, expected: string) {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

async function requireUnlocked() {
  const session = await useSession<AdminSession>(sessionConfig());
  if (!session.data.unlocked) throw new Error("Unauthorized");
}

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((d: { password: string }) => d)
  .handler(async ({ data }) => {
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected) throw new Error("ADMIN_PASSWORD not configured");
    if (!pwMatches(data.password, expected)) return { ok: false as const };
    const session = await useSession<AdminSession>(sessionConfig());
    await session.update({ unlocked: true });
    return { ok: true as const };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  await session.clear();
  return { ok: true as const };
});

export const adminStatus = createServerFn({ method: "GET" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  return { unlocked: !!session.data.unlocked };
});

// ---------- Packages ----------

const packageSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1).max(120),
  blurb: z.string().max(500).default(""),
  duration: z.string().max(40).default(""),
  from_price: z.number().int().min(0).default(0),
  type: z.string().max(40).default("Domestic"),
  image_url: z.string().max(1000).default(""),
  highlights: z.array(z.string().max(200)).default([]),
  active: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export const listAllPackages = createServerFn({ method: "GET" }).handler(async () => {
  await requireUnlocked();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("packages")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const savePackage = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => packageSchema.parse(d))
  .handler(async ({ data }) => {
    await requireUnlocked();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    if (data.id) {
      const { id: _id, ...rest } = data;
      void _id;
      const { error } = await supabaseAdmin.from("packages").update(rest).eq("id", data.id);
      if (error) throw new Error(error.message);
    } else {
      const { id: _ignore, ...rest } = data;
      void _ignore;
      const { error } = await supabaseAdmin.from("packages").insert(rest);
      if (error) throw new Error(error.message);
    }
    return { ok: true as const };
  });

export const deletePackage = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => d)
  .handler(async ({ data }) => {
    await requireUnlocked();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("packages").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

// ---------- Offers ----------

const offerSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(1).max(120),
  description: z.string().max(500).default(""),
  image_url: z.string().max(1000).default(""),
  discount: z.string().max(40).default(""),
  valid_until: z.string().nullable().optional(),
  active: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export const listAllOffers = createServerFn({ method: "GET" }).handler(async () => {
  await requireUnlocked();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("offers")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const saveOffer = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => offerSchema.parse(d))
  .handler(async ({ data }) => {
    await requireUnlocked();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload = { ...data, valid_until: data.valid_until || null };
    if (data.id) {
      const { id: _id, ...rest } = payload;
      void _id;
      const { error } = await supabaseAdmin.from("offers").update(rest).eq("id", data.id);
      if (error) throw new Error(error.message);
    } else {
      const { id: _ignore, ...rest } = payload;
      void _ignore;
      const { error } = await supabaseAdmin.from("offers").insert(rest);
      if (error) throw new Error(error.message);
    }
    return { ok: true as const };
  });

export const deleteOffer = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => d)
  .handler(async ({ data }) => {
    await requireUnlocked();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("offers").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
