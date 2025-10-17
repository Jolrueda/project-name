import { Controller, Get, Param, Post, Body, Delete, Put, NotFoundException, Patch} from '@nestjs/common';
import { NotFoundError } from 'rxjs';
import { CreateArticleDto, UpdateArticleDto } from './articles.dto';




interface Article {
    id: number;
    title: string;
    content: string;
}

@Controller('articles')
export class ArticlesController {
    private articles: Article[] = [
        {
            id: 1,
            title: 'First Article',
            content: 'This is the content of the first article.',
        },
        {
            id: 2,
            title: 'Second Article',
            content: 'This is the content of the second article.',
        },
    ];

    @Get()
    findAll(): Article[] {
        return this.articles;
    }

    @Get(':id')
    findOne(@Param('id') id: string): Article | string {
        const article = this.articles.find(article => article.id === parseInt(id));
        if(!article){
            throw new NotFoundException("Article not found");
        }
        return article;
    }

    @Post()
    create(@Body() article: CreateArticleDto): Article  {
       const newArticle = { ...article, id: this.articles.length + 1 };
       
       this.articles.push(newArticle);

       return newArticle;

    }

    @Delete(':id')
    delete(@Param('id') id: string): { message: string } {
        const index = this.articles.findIndex(article => article.id === parseInt(id));
        if (index === -1) {
            throw new NotFoundException("Article not found");
        }
        this.articles.splice(index, 1);
        return {
            message: "Article deleted successfully"
        };
    }
    
    @Put(':id')
    replace(@Param('id') id: string, @Body() article: CreateArticleDto): {message: string} | string {
        const index = this.articles.findIndex(article => article.id === parseInt(id));  
        if (index === -1) {
            throw new NotFoundException("Article not found");
        }
        this.articles[index] = { ...article, id: parseInt(id) };
        return {
            message: "Article replaced successfully"
        };
    }
    
    @Patch(':id')
    partialUpdate(@Param('id') id: string, @Body() article: Partial<CreateArticleDto>): {message: string} | string {
        const index = this.articles.findIndex(article => article.id === parseInt(id));
        if (index === -1) {
            throw new NotFoundException("Article not found");
        }
        this.articles[index] = { ...this.articles[index], ...article  };
        return {
            message: "Article replaced successfully"
        };
    }
       
    

        
    

}
