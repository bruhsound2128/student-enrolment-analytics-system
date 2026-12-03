-- Same four tables as the Database page, written for MySQL.
CREATE DATABASE IF NOT EXISTS enrolment_db CHARACTER SET utf8mb4;
USE enrolment_db;

DROP TABLE IF EXISTS enrolment;
DROP TABLE IF EXISTS class_level;
DROP TABLE IF EXISTS district;
DROP TABLE IF EXISTS state;

CREATE TABLE state (
  state_cd   INT PRIMARY KEY,
  state_name VARCHAR(100) NOT NULL
);

CREATE TABLE district (
  district_cd   INT PRIMARY KEY,
  district_name VARCHAR(100) NOT NULL,
  state_cd      INT NOT NULL,
  FOREIGN KEY (state_cd) REFERENCES state(state_cd)
);

CREATE TABLE class_level (
  class_no     INT PRIMARY KEY,
  school_stage VARCHAR(30) NOT NULL
);

CREATE TABLE enrolment (
  enrolment_id INT AUTO_INCREMENT PRIMARY KEY,
  district_cd  INT NOT NULL,
  class_no     INT NOT NULL,
  age          INT NOT NULL,
  gender       ENUM('Boys','Girls') NOT NULL,
  students     INT NOT NULL CHECK (students >= 0),
  UNIQUE (district_cd, class_no, age, gender),
  FOREIGN KEY (district_cd) REFERENCES district(district_cd),
  FOREIGN KEY (class_no)    REFERENCES class_level(class_no)
);
