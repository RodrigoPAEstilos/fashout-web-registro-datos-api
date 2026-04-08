import { IsString, IsEmail, IsArray, IsOptional, IsBoolean, MinLength, MaxLength } from 'class-validator';

export class CreatePromoDisneyDto {
    @IsString()
    @MinLength(2)
    @MaxLength(80)
    firstName!: string;

    @IsString()
    @MinLength(2)
    @MaxLength(80)
    lastName!: string;

    @IsEmail()
    email!: string;

    @IsString()
    @MaxLength(9)
    phone!: string;

    @IsString()
    docType: string;

    @IsString()
    @MinLength(8)
    @MaxLength(12)
    docNumber: string;

    @IsString()
    carrier: string;

    @IsString()
    code: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    categories?: string[];

    @IsString()
    @IsOptional()
    ubigeo: string;

    @IsOptional()
    @IsString()
    userAgent?: string;

    @IsOptional()
    @IsString()
    ipAddress: string;

    @IsOptional()
    @IsString()
    browser?: string;

    @IsOptional()
    @IsString()
    platform?: string;

    @IsOptional()
    @IsString()
    device?: string;

    @IsBoolean()
    @IsOptional()
    isSubscribed?: boolean;

    @IsOptional()
    @IsString()
    otp?: string;

    @IsString()
    @IsOptional()
    originId: string = '1';

    @IsString()
    @IsOptional()
    invoiceNumber?: string;
}
