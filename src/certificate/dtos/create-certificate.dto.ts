import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateCertificateDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  organization: string;

  @Type(() => Date)
  @IsDate()
  @IsNotEmpty()
  issue_date: Date;

  @IsUrl()
  @IsOptional()
  credential_url?: string;
}