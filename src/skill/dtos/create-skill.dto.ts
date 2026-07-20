import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateSkillDto {
  @IsString({ message: 'Title should be a string !' })
  @IsNotEmpty({ message: 'Title is required !' })
  title: string;

  @IsOptional()
  image: string;

  @IsString({ message: 'Type should be a string !' })
  @IsOptional()
  type: string;
}
