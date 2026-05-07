import { query } from "./_generated/server";

export const listUsers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("users").collect();
  },
});

export const listStudents = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("mahasiswa").collect();
  },
});

export const listLecturers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("dosen").collect();
  },
});
