import * as dotenv from "dotenv";
dotenv.config();
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module"; //
import { ValidationPipe } from "@nestjs/common";
import "reflect-metadata";
import { HttpExceptionFilter } from "../src/interface/exceptions/HttpExceptionFilter";

async function bootstrap() {
	const app = await NestFactory.create(AppModule, { cors: true });
	app.useGlobalFilters(new HttpExceptionFilter());
	app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

	await app.listen(process.env.PORT || 3000);
}
bootstrap();
