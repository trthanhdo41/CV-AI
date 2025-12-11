-- MySQL dump 10.13  Distrib 9.4.0, for macos15.4 (arm64)
--
-- Host: localhost    Database: cv_builder
-- ------------------------------------------------------
-- Server version	9.4.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cv_versions`
--

DROP TABLE IF EXISTS `cv_versions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cv_versions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cv_id` int NOT NULL,
  `version_number` int NOT NULL,
  `content_json` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `cv_id` (`cv_id`),
  CONSTRAINT `cv_versions_ibfk_1` FOREIGN KEY (`cv_id`) REFERENCES `cvs` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cv_versions`
--

LOCK TABLES `cv_versions` WRITE;
/*!40000 ALTER TABLE `cv_versions` DISABLE KEYS */;
INSERT INTO `cv_versions` VALUES (3,3,1,'{\"jobPosition\": \"Data Analisys\", \"fullName\": \"Tr\\u1ea7n Thanh \\u0110\\u1ed9\", \"email\": \"trthanhdo41@gmail.commmm\", \"phone\": \"0888889805\", \"address\": \"HCM, VN\", \"objective\": \"L\\u00e3nh \\u0111\\u1ea1o v\\u00e0 ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u \\u0111\\u1ec3 \\u0111\\u01b0a ra quy\\u1ebft \\u0111\\u1ecbnh kinh doanh th\\u00f4ng minh, t\\u0103ng c\\u01b0\\u1eddng hi\\u1ec7u su\\u1ea5t v\\u00e0 t\\u1ed1i \\u01b0u h\\u00f3a quy tr\\u00ecnh. Ph\\u00e1t tri\\u1ec3n v\\u00e0 tri\\u1ec3n khai c\\u00e1c m\\u00f4 h\\u00ecnh ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u ph\\u1ee9c t\\u1ea1p, gi\\u00fap t\\u0103ng 25% doanh thu v\\u00e0 gi\\u1ea3m 15% chi ph\\u00ed v\\u1eadn h\\u00e0nh. \\u0110\\u00f3ng g\\u00f3p v\\u00e0o vi\\u1ec7c x\\u00e2y d\\u1ef1ng chi\\u1ebfn l\\u01b0\\u1ee3c d\\u1eef li\\u1ec7u c\\u1ee7a c\\u00f4ng ty, nh\\u1eb1m n\\u00e2ng cao kh\\u1ea3 n\\u0103ng c\\u1ea1nh tranh v\\u00e0 m\\u1edf r\\u1ed9ng th\\u1ecb tr\\u01b0\\u1eddng.\", \"skills\": [\"Nodejs\"], \"profileImage\": \"https://i.ibb.co/jPzBv1wz/18c06a390a9e.webp\", \"dateOfBirth\": \"2004-09-13\"}','2025-12-09 19:40:18'),(4,3,2,'{\"jobPosition\": \"Data Analyst\", \"fullName\": \"Tr\\u1ea7n Thanh \\u0110\\u1ed9\", \"email\": \"trthanhdo41@gmail.commmm\", \"phone\": \"0888889805\", \"address\": \"HCM, VN\", \"objective\": \"- Ph\\u00e1t tri\\u1ec3n h\\u1ec7 th\\u1ed1ng ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u \\u0111\\u1ec3 t\\u0103ng 30% hi\\u1ec7u su\\u1ea5t kinh doanh v\\u00e0 gi\\u1ea3m 20% th\\u1eddi gian x\\u1eed l\\u00fd d\\u1eef li\\u1ec7u.\\n- X\\u00e2y d\\u1ef1ng m\\u00f4 h\\u00ecnh d\\u1ef1 \\u0111o\\u00e1n doanh s\\u1ed1, gi\\u00fap t\\u0103ng 25% \\u0111\\u1ed9 ch\\u00ednh x\\u00e1c v\\u00e0 gi\\u1ea3m 15% chi ph\\u00ed qu\\u1ea3ng c\\u00e1o.\\n- C\\u1ea3i thi\\u1ec7n quy tr\\u00ecnh thu th\\u1eadp v\\u00e0 ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, gi\\u00fap t\\u0103ng 40% t\\u1ed1c \\u0111\\u1ed9 x\\u1eed l\\u00fd v\\u00e0 gi\\u1ea3m 10% l\\u1ed7i d\\u1eef li\\u1ec7u.\", \"skills\": [\"Nodejs\"], \"profileImage\": \"https://i.ibb.co/jPzBv1wz/18c06a390a9e.webp\", \"dateOfBirth\": \"2004-09-13\", \"education\": [{\"school\": \"\\u0110\\u1ea1i H\\u1ecdc Hoa Sen\", \"degree\": \"Gi\\u1ecfi\", \"major\": \"CNTT - K\\u1ef8 S\\u01af PH\\u1ea6N M\\u1ec0M\", \"gpa\": \"4.0\", \"startDate\": \"2022\", \"endDate\": \"2026\", \"description\": \"Ph\\u00e1t tri\\u1ec3n k\\u1ef9 n\\u0103ng ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u v\\u1edbi th\\u00e0nh t\\u1ef1u v\\u01b0\\u1ee3t tr\\u1ed9i, t\\u0103ng c\\u01b0\\u1eddng hi\\u1ec7u su\\u1ea5t kinh doanh. \\u0110\\u00e3 c\\u1ea3i thi\\u1ec7n quy tr\\u00ecnh ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, gi\\u00fap t\\u0103ng 30% hi\\u1ec7u su\\u1ea5t b\\u00e1n h\\u00e0ng v\\u00e0 gi\\u1ea3m 20% th\\u1eddi gian x\\u1eed l\\u00fd \\u0111\\u01a1n h\\u00e0ng. \\u0110\\u00f3ng g\\u00f3p v\\u00e0o vi\\u1ec7c x\\u00e2y d\\u1ef1ng h\\u1ec7 th\\u1ed1ng b\\u00e1o c\\u00e1o d\\u1eef li\\u1ec7u chuy\\u00ean nghi\\u1ec7p, h\\u1ed7 tr\\u1ee3 quy\\u1ebft \\u0111\\u1ecbnh kinh doanh chi\\u1ebfn l\\u01b0\\u1ee3c.\"}], \"experience\": [{\"company\": \"C\\u00f4ng ty VP Bank\", \"position\": \"Hr\", \"startDate\": \"10-12-2024\", \"endDate\": \"Hi\\u1ec7n t\\u1ea1i\", \"current\": true, \"description\": \"Ph\\u00e1t tri\\u1ec3n v\\u00e0 ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u kinh doanh \\u0111\\u1ec3 h\\u1ed7 tr\\u1ee3 ra quy\\u1ebft \\u0111\\u1ecbnh, t\\u0103ng 25% hi\\u1ec7u su\\u1ea5t b\\u00e1n h\\u00e0ng v\\u00e0 gi\\u1ea3m 30% th\\u1eddi gian x\\u1eed l\\u00fd \\u0111\\u01a1n h\\u00e0ng. \\u0110\\u00e3 l\\u00e3nh \\u0111\\u1ea1o 2 d\\u1ef1 \\u00e1n ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u l\\u1edbn, ho\\u00e0n th\\u00e0nh \\u0111\\u00fang h\\u1ea1n 100% v\\u00e0 ti\\u1ebft ki\\u1ec7m 15% ng\\u00e2n s\\u00e1ch. \\n\\n* T\\u1ed1i \\u01b0u h\\u00f3a quy tr\\u00ecnh ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, gi\\u1ea3m thi\\u1ec3u 20% th\\u1eddi gian x\\u1eed l\\u00fd v\\u00e0 t\\u0103ng c\\u01b0\\u1eddng 40% \\u0111\\u1ed9 ch\\u00ednh x\\u00e1c.\\n* Ph\\u00e1t tri\\u1ec3n v\\u00e0 tri\\u1ec3n khai h\\u1ec7 th\\u1ed1ng b\\u00e1o c\\u00e1o d\\u1eef li\\u1ec7u t\\u1ef1 \\u0111\\u1ed9ng, t\\u0103ng c\\u01b0\\u1eddng 50% hi\\u1ec7u su\\u1ea5t c\\u1ee7a \\u0111\\u1ed9i ng\\u0169 b\\u00e1n h\\u00e0ng.\\n* \\u0110\\u00f3ng g\\u00f3p v\\u00e0o vi\\u1ec7c c\\u1ea3i thi\\u1ec7n quy\\u1ebft \\u0111\\u1ecbnh kinh doanh b\\u1eb1ng c\\u00e1ch cung c\\u1ea5p ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u s\\u00e2u s\\u1eafc v\\u00e0 khuy\\u1ebfn ngh\\u1ecb c\\u1ee5 th\\u1ec3.\"}], \"projects\": [{\"name\": \"Test\", \"role\": \"Test\", \"duration\": \"Test\", \"description\": \"* Ph\\u00e1t tri\\u1ec3n v\\u00e0 tri\\u1ec3n khai c\\u00e1c m\\u00f4 h\\u00ecnh ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, gi\\u00fap t\\u0103ng 30% hi\\u1ec7u su\\u1ea5t ph\\u00e2n t\\u00edch v\\u00e0 gi\\u1ea3m 20% th\\u1eddi gian x\\u1eed l\\u00fd.\\n* T\\u1ed1i \\u01b0u h\\u00f3a quy tr\\u00ecnh thu th\\u1eadp v\\u00e0 ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, d\\u1eabn \\u0111\\u1ebfn t\\u0103ng 25% \\u0111\\u1ed9 ch\\u00ednh x\\u00e1c v\\u00e0 gi\\u1ea3m 15% th\\u1eddi gian th\\u1ef1c hi\\u1ec7n.\\n* X\\u00e2y d\\u1ef1ng v\\u00e0 qu\\u1ea3n l\\u00fd c\\u00e1c b\\u00e1o c\\u00e1o ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, cung c\\u1ea5p th\\u00f4ng tin \\u0111\\u1ecbnh h\\u01b0\\u1edbng cho c\\u00e1c quy\\u1ebft \\u0111\\u1ecbnh kinh doanh v\\u00e0 gi\\u00fap t\\u0103ng 10% doanh thu.\", \"technologies\": \"Test\"}], \"activities\": [{\"organization\": \"Test\", \"role\": \"Test\", \"duration\": \"Test\", \"description\": \"Test\"}], \"certificates\": [{\"name\": \"Test\", \"issuer\": \"Test\", \"date\": \"13/02/2022\"}], \"awards\": [{\"name\": \"Test\", \"issuer\": \"Test\", \"date\": \"22/02/2023\", \"description\": \"Test\"}], \"languages\": [{\"name\": \"English\", \"level\": \"Native\"}], \"interests\": [\"Nh\\u1eadu\"]}','2025-12-09 19:50:46');
/*!40000 ALTER TABLE `cv_versions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cvs`
--

DROP TABLE IF EXISTS `cvs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cvs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `template_id` int DEFAULT NULL,
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `content_json` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `template_id` (`template_id`),
  CONSTRAINT `cvs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `cvs_ibfk_2` FOREIGN KEY (`template_id`) REFERENCES `templates` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cvs`
--

LOCK TABLES `cvs` WRITE;
/*!40000 ALTER TABLE `cvs` DISABLE KEYS */;
INSERT INTO `cvs` VALUES (3,7,4,'CV Data Analisys','{\"jobPosition\": \"Data Analyst\", \"fullName\": \"Tr\\u1ea7n Thanh \\u0110\\u1ed9\", \"email\": \"trthanhdo41@gmail.com\", \"phone\": \"0888889805\", \"address\": \"HCM, VN\", \"objective\": \"- Ph\\u00e1t tri\\u1ec3n h\\u1ec7 th\\u1ed1ng ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u ti\\u00ean ti\\u1ebfn, t\\u0103ng 30% hi\\u1ec7u su\\u1ea5t kinh doanh v\\u00e0 gi\\u1ea3m 20% th\\u1eddi gian x\\u1eed l\\u00fd d\\u1eef li\\u1ec7u, n\\u00e2ng cao hi\\u1ec7u qu\\u1ea3 v\\u1eadn h\\u00e0nh.\\n- X\\u00e2y d\\u1ef1ng m\\u00f4 h\\u00ecnh d\\u1ef1 \\u0111o\\u00e1n doanh s\\u1ed1 ch\\u00ednh x\\u00e1c, gi\\u00fap t\\u0103ng 25% \\u0111\\u1ed9 ch\\u00ednh x\\u00e1c v\\u00e0 gi\\u1ea3m 15% chi ph\\u00ed qu\\u1ea3ng c\\u00e1o, t\\u1ed1i \\u01b0u h\\u00f3a ng\\u00e2n s\\u00e1ch marketing.\\n- C\\u1ea3i thi\\u1ec7n quy tr\\u00ecnh thu th\\u1eadp v\\u00e0 ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, gi\\u00fap t\\u0103ng 40% t\\u1ed1c \\u0111\\u1ed9 x\\u1eed l\\u00fd v\\u00e0 gi\\u1ea3m 10% l\\u1ed7i d\\u1eef li\\u1ec7u, \\u0111\\u1ea3m b\\u1ea3o th\\u00f4ng tin ch\\u00ednh x\\u00e1c v\\u00e0 \\u0111\\u00e1ng tin c\\u1eady.\", \"skills\": [{\"name\": \"Nodejs\", \"level\": \"Intermediate\"}, {\"name\": \"Reactjs\", \"level\": \"Expert\"}], \"profileImage\": \"https://i.ibb.co/jPzBv1wz/18c06a390a9e.webp\", \"dateOfBirth\": \"2004-09-13\", \"education\": [{\"school\": \"\\u0110\\u1ea1i H\\u1ecdc Hoa Sen\", \"degree\": \"Gi\\u1ecfi\", \"major\": \"CNTT - K\\u1ef8 S\\u01af PH\\u1ea6N M\\u1ec0M\", \"gpa\": \"4.0\", \"startDate\": \"2022\", \"endDate\": \"2026\", \"description\": \"Ph\\u00e1t tri\\u1ec3n k\\u1ef9 n\\u0103ng ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, c\\u1ea3i thi\\u1ec7n 30% hi\\u1ec7u su\\u1ea5t b\\u00e1n h\\u00e0ng v\\u00e0 gi\\u1ea3m 20% th\\u1eddi gian x\\u1eed l\\u00fd \\u0111\\u01a1n h\\u00e0ng. \\u0110\\u00f3ng g\\u00f3p v\\u00e0o vi\\u1ec7c x\\u00e2y d\\u1ef1ng h\\u1ec7 th\\u1ed1ng b\\u00e1o c\\u00e1o d\\u1eef li\\u1ec7u chuy\\u00ean nghi\\u1ec7p, h\\u1ed7 tr\\u1ee3 quy\\u1ebft \\u0111\\u1ecbnh kinh doanh chi\\u1ebfn l\\u01b0\\u1ee3c v\\u00e0 t\\u0103ng c\\u01b0\\u1eddng hi\\u1ec7u su\\u1ea5t kinh doanh. T\\u1ed1i \\u01b0u h\\u00f3a quy tr\\u00ecnh ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, gi\\u00fap doanh nghi\\u1ec7p \\u0111\\u1ea1t \\u0111\\u01b0\\u1ee3c th\\u00e0nh t\\u1ef1u v\\u01b0\\u1ee3t tr\\u1ed9i.\"}], \"experience\": [{\"company\": \"C\\u00f4ng ty VP Bank\", \"position\": \"Hr\", \"startDate\": \"10-12-2024\", \"endDate\": \"Hi\\u1ec7n t\\u1ea1i\", \"current\": true, \"description\": \"T\\u00f4i \\u0111\\u00e3 l\\u00e3nh \\u0111\\u1ea1o v\\u00e0 ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u kinh doanh t\\u1ea1i C\\u00f4ng ty VP Bank, t\\u0103ng 25% hi\\u1ec7u su\\u1ea5t b\\u00e1n h\\u00e0ng v\\u00e0 gi\\u1ea3m 30% th\\u1eddi gian x\\u1eed l\\u00fd \\u0111\\u01a1n h\\u00e0ng. C\\u00e1c th\\u00e0nh t\\u1ef1u c\\u1ee5 th\\u1ec3 bao g\\u1ed3m:\\n* T\\u1ed1i \\u01b0u h\\u00f3a quy tr\\u00ecnh ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, gi\\u1ea3m thi\\u1ec3u 20% th\\u1eddi gian x\\u1eed l\\u00fd v\\u00e0 t\\u0103ng c\\u01b0\\u1eddng 40% \\u0111\\u1ed9 ch\\u00ednh x\\u00e1c.\\n* Ph\\u00e1t tri\\u1ec3n v\\u00e0 tri\\u1ec3n khai h\\u1ec7 th\\u1ed1ng b\\u00e1o c\\u00e1o d\\u1eef li\\u1ec7u t\\u1ef1 \\u0111\\u1ed9ng, t\\u0103ng c\\u01b0\\u1eddng 50% hi\\u1ec7u su\\u1ea5t c\\u1ee7a \\u0111\\u1ed9i ng\\u0169 b\\u00e1n h\\u00e0ng.\\n* \\u0110\\u00f3ng g\\u00f3p v\\u00e0o vi\\u1ec7c c\\u1ea3i thi\\u1ec7n quy\\u1ebft \\u0111\\u1ecbnh kinh doanh b\\u1eb1ng c\\u00e1ch cung c\\u1ea5p ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u s\\u00e2u s\\u1eafc, gi\\u00fap ti\\u1ebft ki\\u1ec7m 15% ng\\u00e2n s\\u00e1ch v\\u00e0 ho\\u00e0n th\\u00e0nh 100% d\\u1ef1 \\u00e1n \\u0111\\u00fang h\\u1ea1n.\"}], \"projects\": [{\"name\": \"Test\", \"role\": \"Test\", \"duration\": \"Test\", \"description\": \"* Ph\\u00e1t tri\\u1ec3n v\\u00e0 tri\\u1ec3n khai c\\u00e1c m\\u00f4 h\\u00ecnh ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, gi\\u00fap t\\u0103ng 30% hi\\u1ec7u su\\u1ea5t ph\\u00e2n t\\u00edch v\\u00e0 gi\\u1ea3m 20% th\\u1eddi gian x\\u1eed l\\u00fd, qua \\u0111\\u00f3 n\\u00e2ng cao ch\\u1ea5t l\\u01b0\\u1ee3ng d\\u1eef li\\u1ec7u v\\u00e0 h\\u1ed7 tr\\u1ee3 quy\\u1ebft \\u0111\\u1ecbnh kinh doanh.\\n* T\\u1ed1i \\u01b0u h\\u00f3a quy tr\\u00ecnh thu th\\u1eadp v\\u00e0 ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, d\\u1eabn \\u0111\\u1ebfn t\\u0103ng 25% \\u0111\\u1ed9 ch\\u00ednh x\\u00e1c v\\u00e0 gi\\u1ea3m 15% th\\u1eddi gian th\\u1ef1c hi\\u1ec7n, gi\\u00fap c\\u1ea3i thi\\u1ec7n hi\\u1ec7u su\\u1ea5t v\\u00e0 gi\\u1ea3m thi\\u1ec3u sai s\\u00f3t.\\n* X\\u00e2y d\\u1ef1ng v\\u00e0 qu\\u1ea3n l\\u00fd c\\u00e1c b\\u00e1o c\\u00e1o ph\\u00e2n t\\u00edch d\\u1eef li\\u1ec7u, cung c\\u1ea5p th\\u00f4ng tin \\u0111\\u1ecbnh h\\u01b0\\u1edbng cho c\\u00e1c quy\\u1ebft \\u0111\\u1ecbnh kinh doanh v\\u00e0 gi\\u00fap t\\u0103ng 10% doanh thu, \\u0111\\u00f3ng g\\u00f3p v\\u00e0o s\\u1ef1 ph\\u00e1t tri\\u1ec3n c\\u1ee7a c\\u00f4ng ty.\", \"technologies\": \"Test\"}], \"activities\": [{\"organization\": \"Test\", \"role\": \"Test\", \"duration\": \"Test\", \"description\": \"T\\u00f4i kh\\u00f4ng th\\u1ea5y c\\u00f3 n\\u1ed9i dung g\\u1ed1c \\u0111\\u1ec3 c\\u1ea3i thi\\u1ec7n. B\\u1ea1n vui l\\u00f2ng cung c\\u1ea5p n\\u1ed9i dung g\\u1ed1c c\\u1ea7n c\\u1ea3i thi\\u1ec7n \\u0111\\u1ec3 t\\u00f4i c\\u00f3 th\\u1ec3 h\\u1ed7 tr\\u1ee3 b\\u1ea1n t\\u1ed1t nh\\u1ea5t.\"}], \"certificates\": [{\"name\": \"Test\", \"issuer\": \"Test\", \"date\": \"13/02/2022\"}], \"awards\": [{\"name\": \"Test\", \"issuer\": \"Test\", \"date\": \"22/02/2023\", \"description\": \"Test\"}], \"languages\": [{\"name\": \"English\", \"level\": \"Native\"}], \"interests\": [\"Nh\\u1eadu\"]}','2025-12-09 18:43:52','2025-12-09 19:55:51'),(5,7,8,'CV test','{\"jobPosition\": \"test\", \"fullName\": \"test\", \"email\": \"test\", \"phone\": \"test\", \"address\": \"test\", \"objective\": \"test\", \"skills\": [\"test\"]}','2025-12-09 20:47:31','2025-12-09 20:47:31'),(6,7,6,'CV test','{\"jobPosition\": \"test\", \"fullName\": \"test\", \"email\": \"test\", \"phone\": \"test\", \"address\": \"test\", \"objective\": \"test\", \"skills\": [\"test\"]}','2025-12-09 20:51:54','2025-12-09 20:51:54');
/*!40000 ALTER TABLE `cvs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `templates`
--

DROP TABLE IF EXISTS `templates`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `templates` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `html_structure` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `css_style` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `preview_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `category` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `templates`
--

LOCK TABLES `templates` WRITE;
/*!40000 ALTER TABLE `templates` DISABLE KEYS */;
INSERT INTO `templates` VALUES (4,'Modern Professional','Mẫu CV hiện đại, chuyên nghiệp phù hợp với mọi ngành nghề','<div class=\"cv-modern\">{{content}}</div>','.cv-modern { font-family: Arial; }','/modernresumes.webp',NULL,'2025-12-09 16:45:24'),(5,'Creative Designer','Mẫu CV sáng tạo dành cho designer, nghệ sĩ','<div class=\"cv-creative\">{{content}}</div>','.cv-creative { font-family: Georgia; }','/1.webp',NULL,'2025-12-09 16:45:24'),(6,'Minimalist','Mẫu CV tối giản, đơn giản nhưng tinh tế','<div class=\"cv-minimal\">{{content}}</div>','.cv-minimal { font-family: Helvetica; }','/baker-cv-resume-template_157894-original.webp',NULL,'2025-12-09 16:45:24'),(7,'Executive','Mẫu CV sang trọng cho vị trí quản lý, điều hành','<div class=\"cv-executive\">{{content}}</div>','.cv-executive { font-family: Times; }','/istockphoto-1567383783-612x612.jpg',NULL,'2025-12-09 16:45:24'),(8,'Tech Professional','Mẫu CV dành cho lập trình viên, IT','<div class=\"cv-tech\">{{content}}</div>','.cv-tech { font-family: Courier; }','/5183222.jpg',NULL,'2025-12-09 16:45:24');
/*!40000 ALTER TABLE `templates` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'test_1765299752@example.com','$2b$12$yvhUoTKwmM4HEELKKrf8WOD.HGjpOPjaiZwKE/P2zbIlBfcKKkU5K','Test User','2025-12-09 17:02:33','2025-12-09 17:02:33'),(2,'test_1765299774@example.com','$2b$12$kSB33PgRxdN7cCDNyhoaZubkL/8CWAEpojvGp6O3N9uV4E5hkgC5q','Test User','2025-12-09 17:02:55','2025-12-09 17:02:55'),(3,'test_1765300213@example.com','$2b$12$R9XWMs9.fDEgfhryOVG.eezSDkY4IOAULLaqgSMgiBDTwtCQHN5f.','Test User','2025-12-09 17:10:14','2025-12-09 17:10:14'),(4,'test_1765300524@example.com','$2b$12$Be9.43azrE7Xq9o1q/rKieZQdGYQveaGJks9KGAXEK7csvpXXZlua','Test User','2025-12-09 17:15:25','2025-12-09 17:15:25'),(5,'test_frontend@example.com','$2b$12$UjFz7YXBT0uTeGY0.CI9Se/DqQYVE3gNi0OaR1qmUqss2Nbdwy6km','Frontend Test','2025-12-09 18:12:44','2025-12-09 18:12:44'),(6,'test_cors@example.com','$2b$12$76HpXl0TK/nJrGTQKDCUIuZFhGLQBEvOOw2m3Yrl8P7PYLhmrxECe','CORS Test','2025-12-09 18:27:23','2025-12-09 18:27:23'),(7,'test@gmail.com','$2b$12$K4nzatFGeGJ2TV7TlV5B7Oh/iwFllzxR.zheMQWRLWbe4apZZlIeG','','2025-12-09 18:28:12','2025-12-09 18:28:12');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-10  3:59:09
