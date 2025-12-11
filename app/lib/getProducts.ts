import fs from "fs";
import path from "path";

export function getAllProductImages() {
  const publicPath = path.join(process.cwd(), "public");

  const results: string[] = [];

  function scan(dir: string) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        scan(fullPath);
      } else if (file.toLowerCase().endsWith(".png")) {
        // Public klasöründen başlayan yolu oluştur
        const relativePath = fullPath
          .replace(publicPath, "")
          .replace(/\\/g, "/");

        results.push(relativePath);
      }
    }
  }

  scan(publicPath);
  return results;
}
