// docgen.js
const fs = require('fs-extra');
const readline = require('readline');
const { Configuration, OpenAIApi } = require('openai');

const openai = new OpenAIApi(new Configuration({
  apiKey: process.env.OPENAI_API_KEY, // Set your OpenAI API key in env
}));

// Extracts comments from a JS file
function extractComments(filePath) {
  const code = fs.readFileSync(filePath, 'utf-8');
  const commentRegex = /\/\*\*([\s\S]*?)\*\/|\/\/(.*)/g;
  let match, comments = [];
  while ((match = commentRegex.exec(code)) !== null) {
    comments.push(match[1] || match[2]);
  }
  return comments.join('\n');
}

// Summarizes a documentation file using OpenAI
async function summarizeDoc(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const response = await openai.createChatCompletion({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: `Summarize this documentation:\n${content}` }],
    max_tokens: 200,
  });
  return response.data.choices[0].message.content.trim();
}

// CLI
async function main() {
  const [,, cmd, file] = process.argv;
  if (cmd === 'extract') {
    const comments = extractComments(file);
    fs.writeFileSync('STARTER_DOC.md', comments);
    console.log('Starter doc generated: STARTER_DOC.md');
  } else if (cmd === 'summarize') {
    const summary = await summarizeDoc(file);
    fs.writeFileSync('SUMMARY.md', summary);
    console.log('Summary generated: SUMMARY.md');
  } else {
    console.log('Usage: node docgen.js [extract|summarize] <file>');
  }
}

main();