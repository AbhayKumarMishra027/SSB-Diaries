import { Module } from "@nestjs/common";
import type { DynamicModule } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module.js";
import { AcademiesModule } from "./modules/academies/academies.module.js";
import { HealthModule } from "./modules/health/health.module.js";

@Module({})
export class AppModule {
  static forRoot(databaseUrl: string): DynamicModule {
    return {
      module: AppModule,
      imports: [
        DatabaseModule.forRoot(databaseUrl),
        HealthModule,
        AcademiesModule,
      ],
    };
  }
}
