import { TRPCError, initTRPC, type inferAsyncReturnType } from "@trpc/server";
import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import { auth } from "~/auth/auth";
import { transformer } from "~/utils/trpcTransformer";
import { prisma } from "../db/prisma";
import type { ExtendedUser } from "../models";

export const createContext = async ({ req }: FetchCreateContextFnOptions) => {
  const session = await auth.api.getSession({ headers: req.headers });
  return { user: session?.user as ExtendedUser | undefined, prisma };
};

export type Context = inferAsyncReturnType<typeof createContext>;

const t = initTRPC.context<Context>().create({
  transformer,
  errorFormatter({ shape }) {
    return shape;
  },
});

export const createRouter = t.router;
export const mergeRouters = t.mergeRouters;
export const createMiddleware = t.middleware;

export const publicProcedure = t.procedure;

export const protectedProcedure = publicProcedure.use(
  createMiddleware(({ ctx, next }) => {
    if (!ctx.user) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }
    return next({
      ctx: {
        ...ctx,
        // infers that `user` is non-nullable to downstream resolvers
        user: ctx.user,
      },
    });
  })
);

export const athleteProtectedProcedure = protectedProcedure.use(
  createMiddleware(({ ctx, next }) => {
    if (!ctx.user?.isAthlete) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }
    return next({
      ctx: {
        ...ctx,
        // infers that `user` is non-nullable to downstream resolvers
        user: ctx.user,
      },
    });
  })
);

export const adminProtectedProcedure = protectedProcedure.use(
  createMiddleware(({ ctx, next }) => {
    if (!ctx.user?.isAdmin) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }
    return next({
      ctx: {
        ...ctx,
        // infers that `user` is non-nullable to downstream resolvers
        user: ctx.user,
      },
    });
  })
);
