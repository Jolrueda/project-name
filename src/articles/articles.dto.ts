import { IsString, IsNotEmpty } from 'class-validator';


export class CreateArticleDto {
    @IsNotEmpty()
    @IsString()
    title: string;
    
    @IsNotEmpty()
    @IsString()
    content: string;
}

export class UpdateArticleDto {
    @IsString()
    title?: string;

    @IsString()
    content?: string;
}

export class ArticleResponseDto {
    id: number;
    title: string;
    content: string;
}