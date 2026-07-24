const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\user\\Desktop\\webb2port';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') || f.endsWith('.md') || f.endsWith('.css') || f.endsWith('.js'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // 1. Remove em-dashes
  // Some places have " | ", some have " - "
  // For standard " | ":
  content = content.replace(/ | /g, ' | ');
  // For any remaining " - " (like "process - from" -> "process - from"):
  content = content.replace(/ - /g, ' - ');

  // 2. Remove Dribbble and Behance links
  // In index.html schema
  content = content.replace(/\s*"https:\/\/dribbble\.com\/[^"]*",?/g, '');
  content = content.replace(/\s*"https:\/\/www\.behance\.net\/[^"]*",?/g, '');
  
  // In HTML nav / footer (single line or block)
  // Let's use a regex that matches <a ... dribbble.com ... </a> including newlines
  content = content.replace(/<a[^>]*href="https:\/\/dribbble\.com[^>]*>[\s\S]*?<\/a>/gi, '');
  content = content.replace(/<a[^>]*href="https:\/\/www\.behance\.net[^>]*>[\s\S]*?<\/a>/gi, '');

  // In markdown links
  content = content.replace(/ \| \[Dribbble\]\(https:\/\/dribbble\.com\/[^)]*\)/gi, '');
  content = content.replace(/ \| \[Behance\]\(https:\/\/www\.behance\.net\/[^)]*\)/gi, '');
  content = content.replace(/\[Dribbble\]\(https:\/\/dribbble\.com\/[^)]*\) \| /gi, '');
  content = content.replace(/\[Behance\]\(https:\/\/www\.behance\.net\/[^)]*\) \| /gi, '');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  }
}
