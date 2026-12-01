import { Injectable } from '@nestjs/common';

@Injectable()
export class PrismaService extends PrismaClient implements onModuleInit, onModuleDestroy{
    async onModuleInit(){
        this.$connect();
    }
    async onModuleDestroy(){
        this.$disconnect();
    }
}
