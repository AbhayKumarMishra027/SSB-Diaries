import { Module } from "@nestjs/common";
import { AcademiesController } from "./academies.controller.js";
import { AcademiesRepository } from "./academies.repository.js";
import { AcademiesService } from "./academies.service.js";

@Module({
  controllers: [AcademiesController],
  providers: [AcademiesRepository, AcademiesService],
})
export class AcademiesModule {}
