-- ============================================================================
-- DATABASE SCHEMA: STUDENT ENROLMENT SYSTEM
--
-- This script defines the relational structure used by the project. It creates
-- four tables: state, district, class_level and enrolment. The first three are
-- lookup/reference tables; enrolment stores the actual numeric observations.
--
-- Relationship path:
--   state (1) -------- (many) district
--   district (1) ----- (many) enrolment
--   class_level (1) -- (many) enrolment
--
-- Run with care: the DROP TABLE statements remove existing table data before
-- rebuilding the schema. The loader script then inserts the CSV records.
-- ============================================================================
-- Create the database if it does not already exist. utf8mb4 supports a wide range
-- of Unicode characters in names and other text fields.
CREATE DATABASE IF NOT EXISTS enrolment_db CHARACTER SET utf8mb4;
USE enrolment_db;

-- Drop child tables before parent tables because foreign keys depend on parents.
-- IF EXISTS prevents an error if this is the first time the script is run.
DROP TABLE IF EXISTS enrolment;
DROP TABLE IF EXISTS class_level;
DROP TABLE IF EXISTS district;
DROP TABLE IF EXISTS state;

-- STATE: one row per state/union territory. state_cd is the stable primary key.
CREATE TABLE state (
  state_cd   INT PRIMARY KEY,
  state_name VARCHAR(100) NOT NULL
);

-- DISTRICT: each district belongs to exactly one state. state_cd is therefore
-- a foreign key referencing state(state_cd), enforcing referential integrity.
CREATE TABLE district (
  district_cd   INT PRIMARY KEY,
  district_name VARCHAR(100) NOT NULL,
  state_cd      INT NOT NULL,
  FOREIGN KEY (state_cd) REFERENCES state(state_cd)
);

-- CLASS_LEVEL: lookup table describing classes 1 through 12 and their school stage.
-- Keeping school_stage here avoids repeating the stage text in every enrolment row.
CREATE TABLE class_level (
  class_no     INT PRIMARY KEY,
  school_stage VARCHAR(30) NOT NULL
);

-- ENROLMENT: fact table containing the student count for one district, class,
-- age and gender combination. It references both district and class_level.
CREATE TABLE enrolment (
  -- Surrogate primary key: MySQL automatically generates a new id for each row.
  enrolment_id INT AUTO_INCREMENT PRIMARY KEY,
  district_cd  INT NOT NULL,
  class_no     INT NOT NULL,
  age          INT NOT NULL,
  -- ENUM restricts gender to the two category values used by this dataset.
  gender       ENUM('Boys','Girls') NOT NULL,
  -- CHECK prevents negative enrolment counts from being stored.
  students     INT NOT NULL CHECK (students >= 0),
  -- A combination of district, class, age and gender must occur only once.
  -- This composite UNIQUE constraint identifies the real-world observation.
  UNIQUE (district_cd, class_no, age, gender),
  -- These foreign keys reject enrolment rows pointing to missing districts/classes.
  FOREIGN KEY (district_cd) REFERENCES district(district_cd),
  FOREIGN KEY (class_no)    REFERENCES class_level(class_no)
);
