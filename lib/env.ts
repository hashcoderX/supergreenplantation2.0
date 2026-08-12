import "server-only";

type AppEnv = {
  NODE_ENV: "development" | "test" | "production";
  NEXT_PUBLIC_APP_NAME: string;
};

export const env: AppEnv = {
  NODE_ENV: (process.env.NODE_ENV ?? "development") as AppEnv["NODE_ENV"],
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME ?? "Supergreen",
};
