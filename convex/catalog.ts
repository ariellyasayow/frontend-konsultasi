import { query } from "./_generated/server";

export const listUsers = query({
  args: {},
  handler: async (ctx) => {
    const users = await ctx.db.query("users").collect();
    return users.filter((user) => user.isActive);
  },
});

export const listStudents = query({
  args: {},
  handler: async (ctx) => {
    const students = await ctx.db.query("mahasiswa").collect();
    const activeStudents = [];

    for (const student of students) {
      const user = await ctx.db.get(student.userId);
      if (user?.isActive) {
        activeStudents.push(student);
      }
    }

    return activeStudents;
  },
});

export const listLecturers = query({
  args: {},
  handler: async (ctx) => {
    const lecturers = await ctx.db.query("dosen").collect();
    const activeLecturers = [];

    for (const lecturer of lecturers) {
      const user = await ctx.db.get(lecturer.userId);
      if (user?.isActive && lecturer.isAvailable) {
        activeLecturers.push(lecturer);
      }
    }

    return activeLecturers;
  },
});
