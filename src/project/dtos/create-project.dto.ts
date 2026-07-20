import { Transform } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

export class CreateProjectDto {
  @IsString({ message: 'Title must be a string' })
  @IsNotEmpty({ message: 'Title is required' })
  title: string;

  @IsString({ message: 'Description must be a string' })
  @IsNotEmpty({ message: 'Description is required' })
  description: string;

  @IsOptional()
  @IsString({ message: 'Image path must be a string' })
  image?: string;

  @IsOptional()
  @IsUrl({}, { message: 'GitHub URL must be a valid web link' })
  github_url?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Live URL must be a valid web link' })
  live_url?: string;

  @IsOptional()
  @IsString({ message: 'Category must be a string' })
  category?: string;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
        return JSON.parse(value);
    }
    return value;
  })
  @IsArray({ message: 'Skills must be an array of skill IDs' })
  @IsString({ each: true, message: 'Each skill ID must be a string' })
  skills?: string[];
}
