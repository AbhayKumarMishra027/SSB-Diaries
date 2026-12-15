import { Controller, Get, Param } from "@nestjs/common";
import type { AcademyDetail, AcademySummary } from "@ssb-diaries/types";
import { AcademiesService } from "./academies.service.js";
import { AcademySlugPipe } from "./academy-slug.pipe.js";

@Controller("academies")
export class AcademiesController {
  constructor(private readonly service: AcademiesService) {}

  @Get()
  list(): Promise<AcademySummary[]> {
    return this.service.list();
  }

  @Get(":slug")
  get(@Param("slug", AcademySlugPipe) slug: string): Promise<AcademyDetail> {
    return this.service.get(slug);
  }
}
