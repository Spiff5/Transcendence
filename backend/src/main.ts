import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe, BadRequestException } from '@nestjs/common';
import { join } from 'path';
import * as express from 'express';
import * as fs from 'fs';

async function bootstrap() {
  const httpsOptions = {
    key: fs.readFileSync('./secrets/localhost.key'),
    cert: fs.readFileSync('./secrets/localhost.crt'),
  };
  const app = await NestFactory.create(AppModule, {
    httpsOptions,
  });

  console.log(`HTTPS server running on https://localhost:${process.env.PORT ?? 3000}`);
  process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
  });

  process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Rejection:', reason);
  });

  // rendre accessible le dossier public
  app.use('/public', express.static(join(__dirname, '..', 'public')));

  // rendre accessible le dossier uploads pr récup les fichiers téléchargés par l'utilisateur
  app.use('/uploads', express.static(join(process.cwd(), 'uploads')));

  // Préfixe global pour tous les endpoints
  app.setGlobalPrefix('api');

  // Middleware global pour validation automatique des DTOs
  app.useGlobalPipes(
    new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        exceptionFactory: (errors) => {
          console.log(errors);
          return new BadRequestException(errors);
        },
      })
  );

  app.enableCors({
    origin: true
  });
  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('FT Transcendence API')
    .setDescription('API publique sécurisée avec clé API')
    .setVersion('1.0')
    .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.BACKEND_PORT || 3000;
  await app.listen(port);
  console.log(`Backend running on https://localhost:${port}`);
  console.log(`Swagger docs available on https://localhost:${port}/api/docs`);

  websocket();
}

bootstrap();

function handleMessage(connections, bytes, id)
{
	const message = JSON.parse(bytes.toString());
	if (message.type === "mp")
	{
		if (connections[message.id])
		{
			const servAnswer = {id: id, type: "mp"};
			connections[message.id].send(JSON.stringify(servAnswer));
		}
	}
	else if (message.type === "comment")
	{
		const servAnswer = {id: message.id, type: "comment"};
		Object.keys(connections).forEach((id) =>
		{
			connections[id].send(JSON.stringify(servAnswer));
		})
	}
	else if (message.type === "notif")
	{
		if (connections[message.id])
		{
			const servAnswer = {id: id, type: "notif"};
			connections[message.id].send(JSON.stringify(servAnswer));
		}
	}
}

function websocket()
{
	const servPort = 3001;
	const { WebSocketServer } = require("ws");
	const https = require("https");

	const server = https.createServer({
		key: fs.readFileSync('./secrets/localhost.key'),
		cert: fs.readFileSync('./secrets/localhost.crt')
	});
	const wsServer = new WebSocketServer({ server });

	const connections = {};
	const url = require("url");

	const handleClose = (id) => {
	  delete connections[id];
	}

	wsServer.on("connection", (connection, request) => {
	  const { id } = url.parse(request.url, true).query;
	  if (Number(id) === -1)
		  return;
	  connections[id] = connection;
	  connection.on("message", (message) => handleMessage(connections, message, id));
	  connection.on("close", () => handleClose(id));
	  connection.on("error", console.error);
	})

	server.listen(servPort, () => {
	  console.log(`WebSocket server is running on servPort ${servPort}`);
	})
}
