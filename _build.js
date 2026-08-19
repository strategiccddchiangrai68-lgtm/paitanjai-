/*
 * สคริปต์ประกอบไฟล์ index.html
 * -------------------------------------------------
 * index.html เป็นไฟล์เดียวขนาดใหญ่ (~2.3MB) เพราะฝังฟอนต์ TH Sarabun New,
 * โลโก้ พช., ไอคอนแอป และรูปพื้นหลังธีมไว้ในตัวเป็น base64 ทั้งหมด
 * การแก้ไฟล์นั้นตรง ๆ ทำได้ยาก จึงแยกเป็น 2 ส่วน:
 *
 *   _template.html  = โครง HTML/CSS/JS ที่แก้ไขได้สะดวก (มี placeholder __XXX__)
 *   _assets/*.txt   = ข้อมูล base64 ของฟอนต์/รูป
 *
 * วิธีใช้: แก้ _template.html แล้วรัน   node _build.js
 * ผลลัพธ์: เขียนทับ index.html ให้ใหม่
 */
const fs = require('fs');
const path = require('path');

const asset = (name) => fs.readFileSync(path.join(__dirname, '_assets', name), 'utf8').trim();

const MAP = {
  '__FAVICON__':      'favicon.txt',
  '__FONT_REGULAR__': 'font_regular.txt',
  '__FONT_BOLD__':    'font_bold.txt',
  '__APPICON__':      'appicon.txt',
  '__LOGO__':         'logo.txt',
  '__THEME_BLUE__':   'theme_blue.txt',
  '__THEME_GOLD__':   'theme_gold.txt',
  '__HTML2CANVAS__':  'html2canvas.js',
  '__JSPDF__':        'jspdf.js',
};

let html = fs.readFileSync(path.join(__dirname, '_template.html'), 'utf8');

for (const [placeholder, file] of Object.entries(MAP)) {
  const count = html.split(placeholder).length - 1;
  if (count === 0) console.warn('เตือน: ไม่พบ placeholder ' + placeholder + ' ใน _template.html');
  html = html.split(placeholder).join(asset(file));
}

const leftover = html.match(/__[A-Z_]+__/g);
if (leftover) {
  console.error('ผิดพลาด: ยังมี placeholder เหลืออยู่ ->', [...new Set(leftover)].join(', '));
  process.exit(1);
}

fs.writeFileSync(path.join(__dirname, 'index.html'), html, 'utf8');
console.log('สร้าง index.html เรียบร้อย ขนาด', fs.statSync(path.join(__dirname, 'index.html')).size, 'ไบต์');
