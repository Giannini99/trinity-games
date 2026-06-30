INSERT INTO tb_categoria (nome) VALUES ('Jogos de Cartas');
INSERT INTO tb_categoria (nome) VALUES ('Jogos de Tabuleiro');

INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Uno', 'Clássico jogo de cartas para toda família.', 29.90, 'https://upload.wikimedia.org/wikipedia/en/f/f9/Uno_cardgame.jpg', 1);

INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Catan', 'Jogo de estratégia e colonização.', 199.90, 'https://upload.wikimedia.org/wikipedia/en/b/b0/Catan-2015-boxart.jpg', 2);

INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Exploding Kittens', 'Jogo de cartas rápido e caótico.', 79.90, 'https://m.media-amazon.com/images/I/91aW00Y1FfL.jpg', 1);

DELETE FROM tb_user WHERE username = 'admin';

INSERT INTO tb_user (username, display_name, password, role) VALUES ('admin', 'Administrador', '$2a$10$3oMmA.cUzF1gvn8UkEkgeu3EEjEjhduNPs0t.UK51k3JMz0aYJg3i', 'ADMIN');