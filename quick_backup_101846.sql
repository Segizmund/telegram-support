-- MySQL dump 10.13  Distrib 8.0.44, for Linux (aarch64)
--
-- Host: localhost    Database: telegram-support
-- ------------------------------------------------------
-- Server version	8.0.44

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
-- Table structure for table `cache`
--

DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache`
--

LOCK TABLES `cache` WRITE;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache_locks`
--

LOCK TABLES `cache_locks` WRITE;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_batches`
--

LOCK TABLES `job_batches` WRITE;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `ticket_id` bigint unsigned NOT NULL,
  `direction` enum('incoming','outgoing') COLLATE utf8mb4_unicode_ci NOT NULL,
  `text` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `telegram_message_id` bigint unsigned DEFAULT NULL,
  `status` enum('sent','delivered','read') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'sent',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `messages_ticket_id_foreign` (`ticket_id`),
  CONSTRAINT `messages_ticket_id_foreign` FOREIGN KEY (`ticket_id`) REFERENCES `support_tickets` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=94 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
INSERT INTO `messages` VALUES (1,1,'incoming','Привет',218,'sent','2025-11-11 07:41:32','2025-11-11 07:41:32'),(2,2,'incoming','Интернет залупа, поддержите меня(',221,'sent','2025-11-11 07:56:00','2025-11-11 07:56:00'),(3,1,'outgoing','1',NULL,'sent','2026-01-02 18:38:48','2026-01-02 18:38:48'),(4,1,'outgoing','2',NULL,'sent','2026-01-02 18:40:08','2026-01-02 18:40:08'),(5,1,'outgoing','3',NULL,'sent','2026-01-02 18:41:49','2026-01-02 18:41:49'),(6,1,'outgoing','4',NULL,'sent','2026-01-02 18:42:30','2026-01-02 18:42:30'),(7,1,'outgoing','5',NULL,'sent','2026-01-02 18:43:19','2026-01-02 18:43:19'),(8,3,'incoming','привет',231,'sent','2026-01-02 18:43:58','2026-01-02 18:43:58'),(9,3,'incoming','дружище',232,'sent','2026-01-02 18:44:03','2026-01-02 18:44:03'),(10,3,'incoming','не еби мозги мне!!!!',233,'sent','2026-01-02 18:44:11','2026-01-02 18:44:11'),(11,3,'outgoing','Дарова',NULL,'sent','2026-01-02 18:44:27','2026-01-02 18:44:27'),(12,3,'incoming','э',235,'sent','2026-01-02 18:44:34','2026-01-02 18:44:34'),(13,3,'incoming','робот',236,'sent','2026-01-02 18:44:36','2026-01-02 18:44:36'),(14,3,'outgoing','чего тебе',NULL,'sent','2026-01-02 18:47:29','2026-01-02 18:47:29'),(15,3,'outgoing','бип - боп',NULL,'sent','2026-01-02 18:47:36','2026-01-02 18:47:36'),(16,3,'incoming','смайлики есть?',240,'sent','2026-01-02 18:47:43','2026-01-02 18:47:43'),(17,3,'incoming','Дружок? ❤️',241,'sent','2026-01-02 18:47:50','2026-01-02 18:47:50'),(18,3,'incoming','А вот так?',243,'sent','2026-01-02 18:48:02','2026-01-02 18:48:02'),(19,3,'outgoing','сердце есть',NULL,'sent','2026-01-02 18:48:10','2026-01-02 18:48:10'),(20,1,'outgoing','6',NULL,'sent','2026-01-02 19:11:40','2026-01-02 19:11:40'),(21,1,'incoming','7',246,'sent','2026-01-02 19:12:01','2026-01-02 19:12:01'),(22,1,'outgoing','8',NULL,'sent','2026-01-02 19:14:04','2026-01-02 19:14:04'),(23,1,'incoming','9',248,'sent','2026-01-02 19:17:06','2026-01-02 19:17:06'),(24,3,'outgoing','я робот, бип-боп',NULL,'sent','2026-01-02 19:17:46','2026-01-02 19:17:46'),(25,3,'incoming','Я человек',250,'sent','2026-01-02 19:17:52','2026-01-02 19:17:52'),(26,3,'incoming','я тоже не могу сочинить симфонию',251,'sent','2026-01-02 19:17:58','2026-01-02 19:17:58'),(27,3,'outgoing','((',NULL,'sent','2026-01-02 19:18:02','2026-01-02 19:18:02'),(28,3,'incoming','и тоже не могу превратить кусок холста в шедевр искусства',253,'sent','2026-01-02 19:18:11','2026-01-02 19:18:11'),(29,3,'outgoing','сука оно работает, осталось все сделать плавно',NULL,'sent','2026-01-02 19:18:58','2026-01-02 19:18:58'),(30,3,'incoming','Не работает!',255,'sent','2026-01-02 19:19:05','2026-01-02 19:19:05'),(31,3,'incoming','хуй хуй хуй',256,'sent','2026-01-02 19:19:11','2026-01-02 19:19:11'),(32,3,'incoming','вот видишь?',257,'sent','2026-01-02 19:19:14','2026-01-02 19:19:14'),(33,3,'incoming','А я написал привет дружище',258,'sent','2026-01-02 19:19:18','2026-01-02 19:19:18'),(34,3,'outgoing','не понял',NULL,'sent','2026-01-02 19:20:21','2026-01-02 19:20:21'),(35,3,'outgoing','что не так?',NULL,'sent','2026-01-02 19:20:24','2026-01-02 19:20:24'),(36,3,'incoming','хуй хуй хуй',261,'sent','2026-01-02 19:20:34','2026-01-02 19:20:34'),(37,3,'outgoing','работает',NULL,'sent','2026-01-02 19:20:45','2026-01-02 19:20:45'),(38,3,'outgoing','еще и как работает',NULL,'sent','2026-01-02 19:20:50','2026-01-02 19:20:50'),(39,3,'incoming','а я писал привет дружище Максим',264,'sent','2026-01-02 19:20:50','2026-01-02 19:20:50'),(40,3,'incoming','а получается хуй хуй хуй',265,'sent','2026-01-02 19:20:53','2026-01-02 19:20:53'),(41,3,'outgoing','ахахахахахах',NULL,'sent','2026-01-02 19:22:56','2026-01-02 19:22:56'),(42,3,'outgoing','как же так(',NULL,'sent','2026-01-02 19:23:00','2026-01-02 19:23:00'),(43,3,'incoming','Ахахахах',268,'sent','2026-01-02 19:23:06','2026-01-02 19:23:06'),(44,3,'incoming','Баг какой-то',269,'sent','2026-01-02 19:23:08','2026-01-02 19:23:08'),(45,3,'incoming','подумай как исправить',270,'sent','2026-01-02 19:23:18','2026-01-02 19:23:18'),(46,3,'outgoing','нужно все фиксить',NULL,'sent','2026-01-02 19:23:20','2026-01-02 19:23:20'),(47,1,'outgoing','1',NULL,'sent','2026-01-04 14:40:43','2026-01-04 14:40:43'),(48,1,'outgoing','Данный диалог завершен. Спасибо за обращение! Ваше следующее сообщение автоматически создаст новый тикет в службе поддержки.',NULL,'sent','2026-01-04 15:52:57','2026-01-04 15:52:57'),(49,1,'incoming','1',274,'sent','2026-01-04 15:54:00','2026-01-04 15:54:00'),(50,1,'incoming','1123',275,'sent','2026-01-04 15:54:23','2026-01-04 15:54:23'),(55,1,'outgoing','1',NULL,'sent','2026-01-04 16:59:05','2026-01-04 16:59:05'),(56,1,'incoming','я',282,'sent','2026-01-04 16:59:26','2026-01-04 16:59:26'),(57,1,'incoming','1',285,'sent','2026-01-04 16:59:26','2026-01-04 16:59:26'),(58,1,'incoming','ччч',286,'sent','2026-01-04 16:59:26','2026-01-04 16:59:26'),(59,1,'incoming','123',287,'sent','2026-01-04 16:59:27','2026-01-04 16:59:27'),(60,1,'incoming','1',288,'sent','2026-01-04 16:59:27','2026-01-04 16:59:27'),(61,1,'incoming','13123121',289,'sent','2026-01-04 16:59:27','2026-01-04 16:59:27'),(62,1,'incoming','яяя',290,'sent','2026-01-04 16:59:27','2026-01-04 16:59:27'),(63,1,'incoming','фывфвфы',291,'sent','2026-01-04 16:59:28','2026-01-04 16:59:28'),(64,1,'incoming','12313',292,'sent','2026-01-04 16:59:28','2026-01-04 16:59:28'),(65,1,'incoming','123',294,'sent','2026-01-04 16:59:28','2026-01-04 16:59:28'),(66,1,'incoming','123',295,'sent','2026-01-04 16:59:29','2026-01-04 16:59:29'),(67,1,'incoming','привет',296,'sent','2026-01-04 16:59:36','2026-01-04 16:59:36'),(68,1,'incoming','1',297,'sent','2026-01-04 17:00:11','2026-01-04 17:00:11'),(69,1,'outgoing','привет',NULL,'sent','2026-01-04 17:00:17','2026-01-04 17:00:17'),(70,1,'outgoing','Данный диалог завершен. Спасибо за обращение! Ваше следующее сообщение автоматически создаст новый тикет в службе поддержки.',NULL,'sent','2026-01-04 17:00:22','2026-01-04 17:00:22'),(71,1,'outgoing','1',NULL,'sent','2026-01-04 17:07:11','2026-01-04 17:07:11'),(72,1,'outgoing','яя',NULL,'sent','2026-01-04 17:07:22','2026-01-04 17:07:22'),(73,1,'outgoing','чч',NULL,'sent','2026-01-04 17:08:44','2026-01-04 17:08:44'),(74,1,'outgoing','---',NULL,'sent','2026-01-04 17:10:27','2026-01-04 17:10:27'),(75,1,'incoming','привет еще раз',300,'sent','2026-01-04 17:13:35','2026-01-04 17:13:35'),(76,1,'incoming','еще раз',301,'sent','2026-01-04 17:13:35','2026-01-04 17:13:35'),(77,1,'incoming','ззз',302,'sent','2026-01-04 17:13:35','2026-01-04 17:13:35'),(78,1,'incoming','666',303,'sent','2026-01-04 17:13:35','2026-01-04 17:13:35'),(79,1,'incoming','зз',307,'sent','2026-01-04 17:13:36','2026-01-04 17:13:36'),(80,1,'incoming','---',308,'sent','2026-01-04 17:13:36','2026-01-04 17:13:36'),(81,1,'incoming','о',310,'sent','2026-01-04 17:13:37','2026-01-04 17:13:37'),(82,1,'incoming','1',311,'sent','2026-01-04 17:13:37','2026-01-04 17:13:37'),(83,1,'incoming','тест тест',312,'sent','2026-01-04 17:13:37','2026-01-04 17:13:37'),(84,1,'outgoing','919',NULL,'sent','2026-01-04 17:13:53','2026-01-04 17:13:53'),(85,1,'incoming','858',314,'sent','2026-01-04 17:13:58','2026-01-04 17:13:58'),(86,1,'outgoing','12',NULL,'sent','2026-01-04 17:15:07','2026-01-04 17:15:07'),(87,1,'incoming','12',316,'sent','2026-01-04 17:15:12','2026-01-04 17:15:12'),(88,1,'outgoing','Данный диалог завершен. Спасибо за обращение! Ваше следующее сообщение автоматически создаст новый тикет в службе поддержки.',NULL,'sent','2026-01-04 17:15:19','2026-01-04 17:15:19'),(89,9,'incoming','яя',318,'sent','2026-01-04 17:15:22','2026-01-04 17:15:22'),(90,9,'outgoing','опа, новый тике',NULL,'sent','2026-01-04 17:15:31','2026-01-04 17:15:31'),(91,9,'incoming','да',320,'sent','2026-01-04 17:15:36','2026-01-04 17:15:36'),(92,9,'incoming','пизда',321,'sent','2026-01-04 17:15:46','2026-01-04 17:15:46'),(93,9,'outgoing','Данный диалог завершен. Спасибо за обращение! Ваше следующее сообщение автоматически создаст новый тикет в службе поддержки.',NULL,'sent','2026-01-04 17:15:55','2026-01-04 17:15:55');
/*!40000 ALTER TABLE `messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'0001_01_01_000000_create_users_table',1),(2,'0001_01_01_000001_create_cache_table',1),(3,'0001_01_01_000002_create_jobs_table',1),(5,'2025_11_11_062928_create_telegram_users_table',2),(6,'2025_11_11_063420_create_support_tickets_table',2),(7,'2025_11_11_063431_create_messages_table',2),(8,'2025_11_11_193927_create_personal_access_tokens_table',3),(9,'2026_01_04_160815_remove_unique_from_chat_id_in_support_tickets',4);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `password_reset_tokens`
--

LOCK TABLES `password_reset_tokens` WRITE;
/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personal_access_tokens`
--

DROP TABLE IF EXISTS `personal_access_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `personal_access_tokens` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint unsigned NOT NULL,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_access_tokens`
--

LOCK TABLES `personal_access_tokens` WRITE;
/*!40000 ALTER TABLE `personal_access_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `personal_access_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
INSERT INTO `sessions` VALUES ('3AFDcJdEdYwYsAR62iU3Eotfrbp8lL0MKduG4Jjh',1,'192.168.65.1','Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:146.0) Gecko/20100101 Firefox/146.0','YTo1OntzOjY6Il90b2tlbiI7czo0MDoiU3hjcVNyallPdEc3T25KdzdhQnZaMzlSTHVld1VrWnNielpBb3dXciI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MzU6Imh0dHA6Ly90ZWxlZ3JhbS1zdXBwb3J0L2FwaS9kaWFsb2dzIjtzOjU6InJvdXRlIjtOO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjUwOiJsb2dpbl93ZWJfNTliYTM2YWRkYzJiMmY5NDAxNTgwZjAxNGM3ZjU4ZWE0ZTMwOTg5ZCI7aToxO3M6MTc6InBhc3N3b3JkX2hhc2hfd2ViIjtzOjYwOiIkMnkkMTIkMlFTSlUvbEc4SFpVTS5McnJNbk9BdWNBVE1XYkRUbGFIdi5HVmd0ZFpGY25BNzRKdGhYSUsiO30=',1767377367);
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `support_tickets`
--

DROP TABLE IF EXISTS `support_tickets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `support_tickets` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `chat_id` bigint unsigned NOT NULL,
  `telegram_user_id` bigint unsigned NOT NULL,
  `status` enum('new','in_progress','resolved') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'new',
  `subject` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `support_tickets_telegram_user_id_foreign` (`telegram_user_id`),
  KEY `support_tickets_chat_id_index` (`chat_id`),
  CONSTRAINT `support_tickets_telegram_user_id_foreign` FOREIGN KEY (`telegram_user_id`) REFERENCES `telegram_users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `support_tickets`
--

LOCK TABLES `support_tickets` WRITE;
/*!40000 ALTER TABLE `support_tickets` DISABLE KEYS */;
INSERT INTO `support_tickets` VALUES (1,516890619,1,'resolved',NULL,'2025-11-11 07:41:32','2026-01-04 17:15:19'),(2,479779885,2,'new',NULL,'2025-11-11 07:56:00','2025-11-11 07:56:00'),(3,546001255,3,'in_progress',NULL,'2026-01-02 18:43:58','2026-01-02 19:23:20'),(9,516890619,1,'resolved','Новое обращение','2026-01-04 17:15:22','2026-01-04 17:15:55');
/*!40000 ALTER TABLE `support_tickets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `telegram_users`
--

DROP TABLE IF EXISTS `telegram_users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `telegram_users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `telegram_id` bigint unsigned NOT NULL,
  `first_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `last_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `language_code` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_bot` tinyint(1) NOT NULL DEFAULT '0',
  `first_seen_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `telegram_users_telegram_id_unique` (`telegram_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `telegram_users`
--

LOCK TABLES `telegram_users` WRITE;
/*!40000 ALTER TABLE `telegram_users` DISABLE KEYS */;
INSERT INTO `telegram_users` VALUES (1,516890619,'Максим',NULL,'AveMaksimus','ru',0,'2026-01-04 17:15:46','2025-11-11 07:41:32','2026-01-04 17:15:46'),(2,479779885,'Денис','Дорохов','dorokhov_Z','ru',0,'2025-11-11 07:56:00','2025-11-11 07:56:00','2025-11-11 07:56:00'),(3,546001255,'Руслан',NULL,'EvMaMis','en',0,'2026-01-02 19:23:18','2026-01-02 18:43:58','2026-01-02 19:23:18');
/*!40000 ALTER TABLE `telegram_users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('admin','user') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'user',
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'admin','noimxl1@gmail.com','admin',NULL,'$2y$12$2QSJU/lG8HZUM.LrrMnOAucATMWbDTlaHv.GVgtdZFcnA74JthXIK','DXuqj0B9Tc1tFzbU2vHvIQSjHSeUBKrVauZIC2Eqq4BKo5tQ1iYavNk6NQ1C','2025-11-05 07:23:02','2025-11-05 07:23:02');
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

-- Dump completed on 2026-01-20  7:18:46
