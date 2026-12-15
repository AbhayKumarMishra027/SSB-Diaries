import { BadRequestException, Injectable } from "@nestjs/common";
import type { PipeTransform } from "@nestjs/common";

@Injectable()
export class AcademySlugPipe implements PipeTransform<string, string> {
  transform(slug: string): string {
    if (slug.length > 100 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new BadRequestException("Invalid academy slug");
    }
    return slug;
  }
}
