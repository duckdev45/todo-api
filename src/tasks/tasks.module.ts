import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { PrismaModule } from '../prisma/prisma.module'; // 引入 PrismaModule

@Module({
  imports: [PrismaModule], // 在這裡註冊，告訴 TasksModule 它需要用到 PrismaModule
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
