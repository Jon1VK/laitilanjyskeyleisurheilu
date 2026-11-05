import { betterAuth } from "better-auth";
import { PrismaUser } from "~/server/models";

export const auth = betterAuth({
  socialProviders: {
    google: {
      clientId: import.meta.env.GOOGLE_CLIENT_ID,
      clientSecret: import.meta.env.GOOGLE_CLIENT_SECRET,
      overrideUserInfoOnSignIn: true,
      mapProfileToUser: (profile) => ({
        ...profile,
        image: profile.picture,
      }),
    },
  },
  user: {
    additionalFields: {
      id: {
        type: "number",
        input: false,
      },
      isAdmin: {
        type: "boolean",
        input: false,
      },
      isAthlete: {
        type: "boolean",
        input: false,
      },
      image: {
        type: "string",
        input: false,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const dbUser = await PrismaUser.findUnique({
            where: { email: user.email },
          });
          return {
            data: {
              ...user,
              isAdmin: dbUser?.isAdmin ?? false,
              isAthlete: dbUser?.isAthlete ?? false,
            },
          };
        },
      },
      update: {
        before: async (user) => {
          if (!user.email) return;
          const dbUser = await PrismaUser.findUnique({
            where: { email: user.email },
          });
          return {
            data: {
              ...user,
              isAdmin: dbUser?.isAdmin ?? false,
              isAthlete: dbUser?.isAthlete ?? false,
            },
          };
        },
      },
    },
  },
});
