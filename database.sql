CREATE DATABASE portfolio;

USE portfolio;

CREATE TABLE projects (

    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT

);

INSERT INTO projects (title, description)
VALUES
('Portfolio Website', 'A full stack portfolio website project'),

('Todo Application', 'Task management application using JavaScript'),

('Weather App', 'Weather checking app using API');