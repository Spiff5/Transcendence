DOCKER		= docker
COMPOSE_FILE= docker-compose.yml

all:
	$(DOCKER) compose -f $(COMPOSE_FILE) up -d --force-recreate

up: 
	-$(DOCKER) container stop frontend backend database
	-$(DOCKER) container rm frontend backend database
	$(DOCKER) compose -f $(COMPOSE_FILE) up -d --build

down:
	$(DOCKER) compose -f $(COMPOSE_FILE) down

front:
	-$(DOCKER) container stop frontend
	-$(DOCKER) container rm frontend
	$(DOCKER) compose -f $(COMPOSE_FILE) up -d --build --no-deps frontend

back:
	-$(DOCKER) container stop backend
	-$(DOCKER) container rm backend
	$(DOCKER) compose -f $(COMPOSE_FILE) up -d --build --no-deps backend

build:
	$(DOCKER) compose -f $(COMPOSE_FILE) build

start:
	$(DOCKER) compose -f $(COMPOSE_FILE) start

stop:
	$(DOCKER) compose -f $(COMPOSE_FILE) stop

restart: stop start

clean:
	$(DOCKER) compose -f $(COMPOSE_FILE) down --remove-orphans

fclean: clean
	$(DOCKER) compose -f $(COMPOSE_FILE) down -v
	$(DOCKER) image rm -f backend_image frontend_image postgres:16-alpine

re: fclean all

.PHONY: all down front back build start stop restart clean fclean re
