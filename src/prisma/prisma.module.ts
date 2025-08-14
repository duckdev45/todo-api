import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // 這裡一定要 export，別的模組才能 import
})
export class PrismaModule {}
