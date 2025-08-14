import { IsString, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';

export class CreateTaskDto {
  @IsString() // 驗證：title 必須是字串
  @IsNotEmpty() // 驗證：title 不可以是空字串
  title: string;

  @IsBoolean() // 驗證：isDone 必須是布林值 (true/false)
  @IsOptional() // 驗證：這個欄位是可選的，不一定要提供
  isDone?: boolean;
}
