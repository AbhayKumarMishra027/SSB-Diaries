import { Controller, Get } from "@nestjs/common";
import type { HealthResponse } from "@ssb-diaries/types";
import { HealthService } from "./health.service.js";

@Controller("health")
export class HealthController {
  constructor(private readonly health: HealthService) {}

  @Get()
  getHealth(): HealthResponse {
    return { status: "ok" };
  }

  @Get("ready")
  async getReadiness(): Promise<{ status: "ready" }> {
    await this.health.checkReadiness();
    return { status: "ready" };
  }
}
