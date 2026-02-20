import { IsNotEmpty, IsString } from 'class-validator';

export class CreateLegalDto {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsNotEmpty()
    @IsString()
    content: string;
}
