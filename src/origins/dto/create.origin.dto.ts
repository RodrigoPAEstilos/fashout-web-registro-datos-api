import { IsString, MaxLength, MinLength } from "class-validator";


export class CreateOriginDto {
    @IsString()
    @MinLength(2)
    @MaxLength(80)
    name!: string;
}