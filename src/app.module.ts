import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal:true}),
    SequelizeModule.forRootAsync({
     inject:[ConfigService],
     useFactory:(ConfigService:ConfigService)=>({
      dialect:"postgres",
      username:"postgres",
      host:ConfigService.get<string>("DB_HOST"),
      port:5432,
      password:ConfigService.get<string>("DB_PASSWORD"),
      database:ConfigService.get<string>("DB_NAME"),
      autoLoadModels:true,
      synchronize:true
     })
    }),
    ProductsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}





















// forRoot da shunaqa yoziladi
// SequelizeModule.forRoot({
//       dialect:"postgres",
//       username:"postgres",
//       host:"localhost",
//       port:5432,
//       password:"0511",
//       database:"sequelize",
//       autoLoadModels:true,
//       synchronize:true
//     }),