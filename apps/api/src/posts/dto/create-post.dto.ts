import { IsNotEmpty, IsString, IsInt, MinLength } from 'class-validator';

export class CreatePostDto {
    @IsString({ message: 'El título debe ser un texto' })
    @IsNotEmpty({ message: 'El título es requerido' })
    @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
    title: string;

    @IsString({ message: 'El contenido debe ser un texto' })
    @IsNotEmpty({ message: 'El contenido es requerido' })
    content: string;

    @IsInt({ message: 'El ID del autor debe ser un número entero' })
    @IsNotEmpty({ message: 'El ID del autor es requerido' })
    authorUserId: number;
}
