import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client'; // 引入 PrismaClient

@Injectable()
// 讓 Service 繼承 PrismaClient，並實作 OnModuleInit 介面
export class PrismaService extends PrismaClient implements OnModuleInit {
  // 確保在模組初始化時，成功連上資料庫
  async onModuleInit() {
    await this.$connect();
  }
}
