CREATE TABLE IF NOT EXISTS compañia;

USE compañia;

CREATE TABLE empleado
(
    id INT (11) NOT NULL AUTO_INCREMENT,
    name VARCHAR(45) DEFAULT NULL,
    salary INT(6) DEFAULT NULL,
    PRIMARY KEY (id);
);

//PAR AINSERTAR

INSERT INTO empleado values
(1,'juan',1000),
(2,'pedro',2000),
(3,'manuel',3000)