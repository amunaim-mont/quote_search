DROP TABLE IF EXISTS q_quotes;
DROP TABLE IF EXISTS q_authors;

CREATE TABLE q_authors (
  authorId INT NOT NULL AUTO_INCREMENT,
  firstName VARCHAR(25) NOT NULL,
  lastName VARCHAR(25) NOT NULL,
  dob DATE NOT NULL,
  dod DATE NULL,
  sex CHAR(1) NOT NULL,
  profession VARCHAR(50) NOT NULL,
  country VARCHAR(50) NOT NULL,
  portrait VARCHAR(255) NOT NULL,
  biography TEXT NOT NULL,
  PRIMARY KEY (authorId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE q_quotes (
  quoteId INT NOT NULL AUTO_INCREMENT,
  quote VARCHAR(500) NOT NULL,
  authorId INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  likes INT DEFAULT 0,
  PRIMARY KEY (quoteId),
  CONSTRAINT fk_quote_author FOREIGN KEY (authorId) REFERENCES q_authors(authorId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO q_authors
(authorId, firstName, lastName, dob, dod, sex, profession, country, portrait, biography)
VALUES
(1, 'Albert', 'Einstein', '1879-03-14', '1955-04-18', 'M', 'Theoretical physicist', 'Germany', 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Albert_Einstein_Head.jpg', 'Albert Einstein was a theoretical physicist known for his work on relativity and his influence on modern science.'),
(2, 'Agatha', 'Christie', '1890-09-15', '1976-01-12', 'F', 'Writer', 'United Kingdom', 'https://upload.wikimedia.org/wikipedia/commons/8/87/Agatha_Christie.png', 'Agatha Christie was an English writer famous for her detective novels and fictional detectives Hercule Poirot and Miss Marple.'),
(3, 'Marie', 'Curie', '1867-11-07', '1934-07-04', 'F', 'Physicist and chemist', 'Poland', 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Marie_Curie_c1920.jpg', 'Marie Curie was a physicist and chemist famous for her research on radioactivity.'),
(4, 'Abraham', 'Lincoln', '1809-02-12', '1865-04-15', 'M', 'US President', 'USA', 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Abraham_Lincoln_O-77_matte_collodion_print.jpg', 'Abraham Lincoln was the 16th president of the United States.'),
(5, 'Mohandas', 'Gandhi', '1869-10-02', '1948-01-30', 'M', 'Lawyer and activist', 'India', 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Portrait_Gandhi.jpg', 'Mahatma Gandhi led a nonviolent campaign for Indian independence.'),
(6, 'Helen', 'Keller', '1880-06-27', '1968-06-01', 'F', 'Author and lecturer', 'USA', 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Helen_Keller_circa_1920_-_restored.jpg', 'Helen Keller was an American author, political activist, and lecturer.'),
(7, 'Benjamin', 'Franklin', '1706-01-17', '1790-04-17', 'M', 'Scientist and inventor', 'USA', 'https://upload.wikimedia.org/wikipedia/commons/8/87/Joseph_Siffrein_Duplessis_-_Benjamin_Franklin_-_Google_Art_Project.jpg', 'Benjamin Franklin was a scientist, inventor, writer, and one of America’s Founding Fathers.');

INSERT INTO q_quotes (quoteId, quote, authorId, category, likes) VALUES
(1, 'Try not to become a man of success, but rather try to become a man of value.', 1, 'Inspirational', 19),
(2, 'Life is like riding a bicycle. To keep your balance you must keep moving.', 1, 'Motivational', 20),
(3, 'Never memorize something that you can look up.', 1, 'Life', 130),
(4, 'The future belongs to those who believe in the beauty of their dreams.', 5, 'Inspirational', 84),
(5, 'The future depends on what you do today.', 5, 'Inspirational', 84),
(6, 'You cannot hope to build a better world without improving the individuals.', 3, 'Life', 100),
(7, 'Nothing in life is to be feared, it is only to be understood.', 3, 'Wisdom', 84),
(8, 'It is never too late to be what you might have been.', 2, 'Motivational', 74),
(9, 'One does not recognize the really important moments in one’s life until it is too late.', 2, 'Wisdom', 36),
(10, 'Whatever you are, be a good one.', 4, 'Inspirational', 43),
(11, 'Those who deny freedom to others deserve it not for themselves.', 4, 'Freedom', 156),
(12, 'When you reach the end of your rope, tie a knot and hang on.', 4, 'Wisdom', 46),
(13, 'In a gentle way you can shake the world.', 5, 'Inspirational', 27),
(14, 'Optimism is the faith that leads to achievement.', 6, 'Motivational', 61),
(15, 'An investment in knowledge always pays the best interest.', 7, 'Wisdom', 92),
(16, 'Either write something worth reading or do something worth writing.', 7, 'Life', 57);
