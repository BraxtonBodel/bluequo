import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {
    @IsEmail({}, { message: 'El email debe tener el formato correcto' })
    email: string;

    @IsNotEmpty({ message: 'La contraseña no puede estar vaciá' })
    @MinLength(6, { message: 'El tamaño minimo de la contraseña es de 6 caracteres' })
    password: string;
}