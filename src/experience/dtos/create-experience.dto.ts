import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateExperienceDto {
  @IsString({ message: 'Job title must be a valid text string.' })
  @IsNotEmpty({ message: 'Job title is required.' })
  job_title: string;

  @IsString({ message: 'Company name must be a valid text string.' })
  @IsNotEmpty({ message: 'Company name is required.' })
  company: string;

  @IsString({ message: 'Description must be a valid text string.' })
  @IsOptional()
  description: string;

  @IsDateString(
    {},
    {
      message: 'Start date must be a valid ISO date string (e.g., YYYY-MM-DD).',
    },
  )
  start_date: string;

  @IsDateString(
    {},
    { message: 'End date must be a valid ISO date string (e.g., YYYY-MM-DD).' },
  )
  @IsOptional()
  end_date: string;

  @IsBoolean({ message: 'is_current must be a boolean value (true or false).' })
  @IsOptional()
  is_current: boolean;
}
