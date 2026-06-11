"""
Download MySQL JDBC Driver
"""
import urllib.request
import os

JDBC_URL = "https://repo1.maven.org/maven2/com/mysql/mysql-connector-j/8.0.33/mysql-connector-j-8.0.33.jar"
OUTPUT_FILE = "mysql-connector-j-8.0.33.jar"

print("📥 Downloading MySQL JDBC Driver...")
print(f"URL: {JDBC_URL}")
print(f"Saving to: {OUTPUT_FILE}")

try:
    urllib.request.urlretrieve(JDBC_URL, OUTPUT_FILE)
    file_size = os.path.getsize(OUTPUT_FILE) / (1024 * 1024)
    print(f"✅ Download complete! Size: {file_size:.2f} MB")
except Exception as e:
    print(f"❌ Error downloading: {e}")
    print("\nPlease download manually from:")
    print("https://dev.mysql.com/downloads/connector/j/")
    print(f"And place the JAR file in: {os.getcwd()}")
