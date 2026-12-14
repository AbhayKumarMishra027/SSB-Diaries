import { Controller, Get } from "@nestjs/common";
import type { HealthResponse } from "@ssb-diaries/types";

@Controller("health")
export class HealthController {
  @Get()
  getHealth(): HealthResponse {
    return { status: "ok" };
  }
}
