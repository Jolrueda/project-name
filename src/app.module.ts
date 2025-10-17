import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArticlesController } from './articles/articles.controller';
import { UsersController } from './users/users.controller';
import { ArticlesService } from './articles/articles.service';

@Module({
  imports: [],
  controllers: [AppController, ArticlesController, UsersController],
  providers: [AppService, ArticlesService],
})
export class AppModule {}
