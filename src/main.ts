import * as dotenv from "dotenv";
dotenv.config();
import { NestFactory } from "@nestjs/core";
import { CompanyModule } from "./modules/CompanyModule";
import { ValidationPipe } from "@nestjs/common";
import "reflect-metadata";

async function bootstrap() {
	const app = await NestFactory.create(CompanyModule, { cors: true });
	app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

	await app.listen(process.env.PORT || 3000);
}
bootstrap();
