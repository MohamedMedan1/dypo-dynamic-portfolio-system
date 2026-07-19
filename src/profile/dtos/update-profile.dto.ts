import { Type } from 'class-transformer';
import {
  IsArray,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';

class SocialLinkDto {
  @IsString()
  platform: string;

  @IsUrl({}, { message: 'Please provide a valid URL' })
  url: string;
}

export class UpdateProfileDto {
  @IsString({ message: 'Job title should be a string' })
  @IsOptional()
  job_title: string;

  @IsString({ message: 'Bio should be a string' })
  @MaxLength(200, { message: 'Bio can be at most 200 character!' })
  @MinLength(1, { message: 'Bio can be at least 1 character!' })
  @IsOptional()
  bio: string;

  @IsString({ message: 'Phone number should be a string' })
  @IsOptional()
  phone: string;
  
  @IsOptional()
  image: string;

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true }) 
  @Type(() => SocialLinkDto) 
  social_links?: SocialLinkDto[];
}
