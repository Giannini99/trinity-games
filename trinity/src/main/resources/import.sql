INSERT INTO tb_categoria (id, nome) VALUES (1, 'Jogos de Cartas');
INSERT INTO tb_categoria (id, nome) VALUES (2, 'Jogos de Tabuleiro');
INSERT INTO tb_categoria (id, nome) VALUES (3, 'Estratégia');
INSERT INTO tb_categoria (id, nome) VALUES (4, 'Party Games');

INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Uno', 'Clássico jogo de cartas para toda família.', 29.90, '/products/uno.png', 1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Exploding Kittens', 'Jogo de cartas rápido, caótico e muito divertido.', 79.90, '/products/exploding-kittens.png', 1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Dobble', 'Jogo de observação e reflexos com partidas rápidas.', 69.90, '/products/dobble.png', 1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('The Mind', 'Jogo cooperativo de cartas baseado em sintonia entre os jogadores.', 89.90, '/products/the-mind.png', 1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Catan', 'Jogo de estratégia, negociação e colonização.', 199.90, '/products/catan.png', 3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Ticket to Ride', 'Jogo de construção de rotas ferroviárias e planejamento.', 249.90, '/products/ticket-to-ride.png', 2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Carcassonne', 'Jogo de colocação de peças para formar cidades, estradas e campos.', 179.90, '/products/carcassonne.png', 3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Pandemic', 'Jogo cooperativo em que os jogadores combatem surtos pelo mundo.', 229.90, '/products/pandemic.png', 2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Azul', 'Jogo abstrato de estratégia com peças coloridas e pontuação por padrões.', 219.90, '/products/azul.png', 3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Dixit', 'Jogo criativo de interpretação de imagens e associação de ideias.', 189.90, '/products/dixit.png', 4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Codenames', 'Jogo de palavras, dedução e trabalho em equipe.', 139.90, '/products/codenames.png', 4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('King of Tokyo', 'Jogo de dados, monstros e disputa pelo domínio de Tokyo.', 199.90, '/products/king-of-tokyo.png', 2);

INSERT INTO tb_user (username, display_name, password, role) VALUES ('admin', 'Administrador', '$2a$10$3oMmA.cUzF1gvn8UkEkgeu3EEjEjhduNPs0t.UK51k3JMz0aYJg3i', 'ADMIN');