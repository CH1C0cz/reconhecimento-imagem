# pyrefly: ignore [missing-import]
import pygame

# Configurações da tela
WIDTH = 800
HEIGHT = 600
FPS = 60
TITLE = "Atari Space Shooter"

# Cores (R, G, B)
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
RED = (255, 0, 0)
GREEN = (0, 255, 0)
BLUE = (0, 0, 255)
YELLOW = (255, 255, 0)
DARK_GRAY = (40, 40, 40)

# Configurações do jogador
PLAYER_SPEED = 5
PLAYER_WIDTH = 50
PLAYER_HEIGHT = 40
PLAYER_COLOR = GREEN

# Configurações do asteroide
ASTEROID_MIN_SPEED = 1
ASTEROID_MAX_SPEED = 4
ASTEROID_MIN_SIZE = 20
ASTEROID_MAX_SIZE = 60
ASTEROID_COLOR = RED
SPAWN_RATE = 90 # Começa mais devagar (1 a cada 1.5s) e vai acelerando

# Configurações do tiro
BULLET_SPEED = -10
BULLET_WIDTH = 5
BULLET_HEIGHT = 15
BULLET_COLOR = YELLOW
