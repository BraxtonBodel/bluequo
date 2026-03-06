import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpdatePostDto {
    @IsOptional()
    @IsString({ message: 'El título debe ser un texto' })
    @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
    title?: string;

    @IsOptional()
    @IsString({ message: 'El contenido debe ser un texto' })
    content?: string;


}
