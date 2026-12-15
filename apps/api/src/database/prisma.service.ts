import type { OnModuleDestroy } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor(databaseUrl: string) {
    const url = new URL(databaseUrl);
    url.searchParams.set("sslmode", "verify-full");

    super({
      adapter: new PrismaPg({
        connectionString: url.href,
        connectionTimeoutMillis: 5_000,
        query_timeout: 5_000,
        enableChannelBinding: true,
      }),
    });
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
