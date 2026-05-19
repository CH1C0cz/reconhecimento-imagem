# pyrefly: ignore [missing-import]
import pygame
import sys
import random
from settings import *
from sprites import Player, Asteroid, Bullet

class Game:
    def __init__(self):
        pygame.init()
        self.screen = pygame.display.set_mode((WIDTH, HEIGHT))
        pygame.display.set_caption(TITLE)
        self.clock = pygame.time.Clock()
        self.running = True
        self.font_name = pygame.font.match_font('arial')

    def new(self):
        # Iniciar um novo jogo
        self.score = 0
        self.all_sprites = pygame.sprite.Group()
        self.asteroids = pygame.sprite.Group()
        self.bullets = pygame.sprite.Group()

        self.player = Player()
        self.all_sprites.add(self.player)
        
        self.spawn_timer = 0
        self.run()

    def run(self):
        # Loop do jogo
        self.playing = True
        while self.playing:
            self.clock.tick(FPS)
            self.events()
            self.update()
            self.draw()

    def events(self):
        # Processar eventos
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                if self.playing:
                    self.playing = False
                self.running = False
            elif event.type == pygame.KEYDOWN:
                if event.key == pygame.K_SPACE:
                    self.player.shoot(self.all_sprites, self.bullets)

    def update(self):
        # Atualizar jogo
        self.all_sprites.update()

        # Calcular dificuldade baseada na pontuação (aumenta a cada 30 pontos)
        difficulty_level = self.score // 30
        
        # Aumentar a frequência de surgimento (reduzindo os frames necessários)
        current_spawn_rate = max(20, SPAWN_RATE - (difficulty_level * 5))

        # Gerar asteroides
        self.spawn_timer += 1
        if self.spawn_timer >= current_spawn_rate:
            self.spawn_timer = 0
            asteroid = Asteroid()
            # Aumentar a velocidade do asteroide de acordo com o nível
            asteroid.speedy += (difficulty_level // 2) # Aumenta a velocidade mais suavemente
            self.all_sprites.add(asteroid)
            self.asteroids.add(asteroid)

        # Colisões: Tiros acertando Asteroides
        hits = pygame.sprite.groupcollide(self.asteroids, self.bullets, True, True)
        for hit in hits:
            self.score += 10 # 10 pontos por asteroide
            
        # Asteroides que passam da tela causam game over
        # Como o update do asteroide dá um self.kill() quando sai da tela,
        # Precisamos de outra lógica, ou checamos o kill aqui.
        # Vamos ajustar: no update do Asteroid não mata, vamos matar e dar game over aqui, ou lá.
        # Correção: O método kill() já o remove dos grupos. Para dar Game Over se chegar no fundo:
        for asteroid in self.asteroids:
            if asteroid.rect.top > HEIGHT:
                self.playing = False # Game Over

        # Colisão: Nave com Asteroides
        hits = pygame.sprite.spritecollide(self.player, self.asteroids, False)
        if hits:
            self.playing = False # Game Over

    def draw(self):
        # Renderizar tela
        self.screen.fill(BLACK)
        self.all_sprites.draw(self.screen)
        # Mostrar pontuação
        self.draw_text(self.screen, f"Score: {self.score}", 24, 60, 10, WHITE)
        pygame.display.flip()

    def show_go_screen(self):
        # Tela de Game Over
        self.screen.fill(BLACK)
        self.draw_text(self.screen, "GAME OVER", 64, WIDTH // 2, HEIGHT // 4, RED)
        self.draw_text(self.screen, f"Score Final: {self.score}", 32, WIDTH // 2, HEIGHT // 2, WHITE)
        self.draw_text(self.screen, "Pressione qualquer tecla para jogar novamente", 24, WIDTH // 2, HEIGHT * 3 / 4, WHITE)
        pygame.display.flip()
        self.wait_for_key()

    def wait_for_key(self):
        waiting = True
        while waiting:
            self.clock.tick(FPS)
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    waiting = False
                    self.running = False
                if event.type == pygame.KEYUP:
                    waiting = False

    def draw_text(self, surf, text, size, x, y, color):
        font = pygame.font.Font(self.font_name, size)
        text_surface = font.render(text, True, color)
        text_rect = text_surface.get_rect()
        text_rect.midtop = (x, y)
        surf.blit(text_surface, text_rect)

if __name__ == '__main__':
    g = Game()
    while g.running:
        g.new()
        if g.running:
            g.show_go_screen()
    pygame.quit()
    sys.exit()
