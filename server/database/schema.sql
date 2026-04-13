-- Additional tables for ABC Progressive School API
-- These tables extend Gibbon's database

-- Contact form submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  submitted_at DATETIME NOT NULL,
  status ENUM('new', 'read', 'responded') DEFAULT 'new',
  responded_at DATETIME NULL,
  responded_by INT NULL,
  INDEX idx_status (status),
  INDEX idx_submitted_at (submitted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Admissions enquiries
CREATE TABLE IF NOT EXISTS admissions_enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  parent_name VARCHAR(255) NOT NULL,
  child_name VARCHAR(255) NOT NULL,
  class_level VARCHAR(50) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  submitted_at DATETIME NOT NULL,
  status ENUM('pending', 'contacted', 'scheduled', 'enrolled', 'declined') DEFAULT 'pending',
  notes TEXT NULL,
  contacted_at DATETIME NULL,
  contacted_by INT NULL,
  INDEX idx_status (status),
  INDEX idx_submitted_at (submitted_at),
  INDEX idx_class_level (class_level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- SMS log
CREATE TABLE IF NOT EXISTS sms_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  recipient VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('sent', 'failed', 'pending') DEFAULT 'pending',
  sent_by INT NOT NULL,
  sent_at DATETIME NOT NULL,
  error_message TEXT NULL,
  cost DECIMAL(10, 4) NULL,
  INDEX idx_sent_at (sent_at),
  INDEX idx_recipient (recipient),
  INDEX idx_status (status),
  FOREIGN KEY (sent_by) REFERENCES gibbonPerson(gibbonPersonID) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- API access log
CREATE TABLE IF NOT EXISTS api_access_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  endpoint VARCHAR(255) NOT NULL,
  method VARCHAR(10) NOT NULL,
  ip_address VARCHAR(45) NOT NULL,
  user_agent TEXT NULL,
  status_code INT NOT NULL,
  response_time INT NULL,
  accessed_at DATETIME NOT NULL,
  INDEX idx_accessed_at (accessed_at),
  INDEX idx_user_id (user_id),
  INDEX idx_endpoint (endpoint),
  FOREIGN KEY (user_id) REFERENCES gibbonPerson(gibbonPersonID) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- News articles (if not using JSON file)
CREATE TABLE IF NOT EXISTS news_articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  date VARCHAR(50) NOT NULL,
  published BOOLEAN DEFAULT FALSE,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  created_by INT NOT NULL,
  INDEX idx_slug (slug),
  INDEX idx_published (published),
  INDEX idx_created_at (created_at),
  FOREIGN KEY (created_by) REFERENCES gibbonPerson(gibbonPersonID) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- System settings
CREATE TABLE IF NOT EXISTS system_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value TEXT NULL,
  setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
  description TEXT NULL,
  updated_at DATETIME NOT NULL,
  updated_by INT NULL,
  INDEX idx_setting_key (setting_key),
  FOREIGN KEY (updated_by) REFERENCES gibbonPerson(gibbonPersonID) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, description, updated_at) VALUES
('site_name', 'ABC Progressive School', 'string', 'School name displayed on website', NOW()),
('site_email', 'hello@abcprogressiveschool.com', 'string', 'Primary contact email', NOW()),
('site_phone', '+211 xxx xxx xxx', 'string', 'Primary contact phone', NOW()),
('admissions_open', 'true', 'boolean', 'Whether admissions are currently open', NOW()),
('sms_enabled', 'true', 'boolean', 'Whether SMS functionality is enabled', NOW())
ON DUPLICATE KEY UPDATE setting_key=setting_key;
