const fs = require('fs');
const path = require('path');
const https = require('https');

// Load environment variables from .env manually (check both local and workspace root)
let envPath = path.resolve(__dirname, '../.env');
if (!fs.existsSync(envPath)) {
  envPath = path.resolve(__dirname, '../../.env');
}
if (fs.existsSync(envPath)) {
  const dotenv = fs.readFileSync(envPath, 'utf-8');
  dotenv.split('\n').forEach(line => {
    const parts = line.split('=');
    if (parts.length > 1) {
      const key = parts[0].trim();
      const value = parts[1].trim().replace(/^['"]|['"]$/g, '');
      process.env[key] = value;
    }
  });
}

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const VBEE_API_KEY = process.env.VBEE_API_KEY;
const VBEE_APP_ID = process.env.VBEE_APP_ID;

// Fallback Vbee voice model
const VBEE_VOICE = process.env.VBEE_VOICE || 'hn_male_manhdung_news_48k-fh';

const assetsDir = path.resolve(__dirname, '../public/assets');

// Helper to extract voice requirement description from prompts-ngay-01.md
function getVoiceRequirementFromScript() {
  const promptsFilePath = path.resolve(__dirname, '../../Prompt/prompts-ngay-01.md');
  let voiceRequirement = 'Giọng nói nam miền bắc Trầm ấm, chuyên nghiệp, chuẩn phong cách Tech Lead chia sẻ'; // default
  try {
    if (fs.existsSync(promptsFilePath)) {
      const fileContent = fs.readFileSync(promptsFilePath, 'utf-8');
      const lines = fileContent.split('\n');
      const voiceLine = lines.find(line => line.toLowerCase().includes('yêu cầu voice:'));
      if (voiceLine) {
        voiceRequirement = voiceLine.split(/yêu cầu voice:/i)[1].trim();
        console.log(`Extracted voice description from prompts file: "${voiceRequirement}"`);
      }
    }
  } catch (err) {
    console.warn(`[Warning] Could not parse prompts file for voice requirements: ${err.message}`);
  }
  return voiceRequirement;
}

// Helper to call Gemini API to classify the voice requirements to a Vbee voice code
async function selectVoiceCodeUsingGemini(description) {
  if (!GEMINI_API_KEY) {
    console.log('[Info] GEMINI_API_KEY missing. Using fallback voice code: ' + VBEE_VOICE);
    return VBEE_VOICE;
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
  const headers = { 'Content-Type': 'application/json' };
  
  const systemPrompt = `You are a voice classifier. Match this user requirement: "${description}" to the single best voice code from this list:
- hn_male_manhdung_news_48k-fhg: Giọng Nam miền Bắc, tông tin tức, trầm ấm, chững chạc, phong cách Tech Lead, chuyên nghiệp
- hn_male_minhquan_yt-stable: Giọng Nam miền Bắc, trẻ trung, nhấn nhá linh hoạt, review khoa học công nghệ, giải trí, năng động
- sg_male_minhhoang_full_48k-fhg: Giọng Nam miền Nam, rõ ràng, dễ nghe, phù hợp nội dung giải trí, giáo dục
- hn_female_ngochuyen_full_48k-fhg: Giọng Nữ miền Bắc, tông tin tức, truyền cảm, rõ ràng, review phim, giải trí
- sg_male_trungkien_vdts_48k-fhg: Giọng Nam miền Nam, trầm ấm, nhấn nhá rõ ràng, review du lịch, thuyết minh phim

Return ONLY the selected voice code as a single string (e.g. "hn_male_manhdung_news_48k-fhg"). Do not include any formatting, markdown, quotes, or other text.`;

  const body = {
    contents: [
      {
        parts: [
          {
            text: systemPrompt
          }
        ]
      }
    ]
  };

  try {
    console.log('Analyzing voice requirement in script via Gemini...');
    const res = await postRequest(url, headers, body);
    if (res.candidates && res.candidates[0] && res.candidates[0].content && res.candidates[0].content.parts[0]) {
      const selectedVoice = res.candidates[0].content.parts[0].text.trim().replace(/['"`\n\r]/g, '');
      console.log(`Gemini mapped the voice requirement to Vbee voice code: "${selectedVoice}"`);
      return selectedVoice;
    }
  } catch (error) {
    console.error('Error asking Gemini to classify voice:', error.message);
  }
  return VBEE_VOICE; // Fallback
}

if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Config for the 8 Scenes
const scenes = [
  {
    id: 1,
    imagePrompt: 'An ultra-realistic cinematic photo of a tired young Vietnamese male software developer in his late 20s, looking exhausted, sitting at a wooden desk late at night. He is positioned on the right side of the frame, resting his head on his arm. On the left side of the desk is his open laptop, casting a soft cool glow. The entire left-middle and upper-middle areas of the frame are empty, dark, and simple, with a subtle dim deep red ambient backlight. Masterpiece, highly detailed skin texture, sharp focus throughout, clear details, no background blur, no bokeh. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.',
    voiceText: 'Web Developer bão hòa, lương chững, lo sợ đào thải ở tuổi ba mươi? Thực tế tuyển dụng!'
  },
  {
    id: 2,
    imagePrompt: 'An ultra-realistic portrait photo of a confident, smiling young Vietnamese male data engineer in his late 20s, sitting in a modern high-tech office. The subject is positioned on the right third of the frame, looking towards his laptop. The left-middle and upper-middle areas are clean and uncluttered, showing a background of large glass windows and concrete walls. Bright, clean studio lighting with soft shadows. The color palette is dominated by clean silver-grays, whites, with subtle thin glowing deep red accent lines. Sharp focus throughout, clear background details, no blur, no bokeh, highly detailed, photorealistic, 8k resolution. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.',
    voiceText: 'Nhưng bạn có biết, một cánh cửa khác mang tên Data Engineering đang cực kỳ khát nhân sự gốc Backend hơn bao giờ hết?'
  },
  {
    id: 3,
    imagePrompt: 'An ultra-realistic conceptual photo of a minimalist corporate tech desk. Close-up of a hand clicking a computer mouse on the bottom-right corner of the frame. The background is a clean, dark, warning-red and charcoal-gray wall, in sharp focus with clear details, no blur, no bokeh. Soft blue screen glow gently reflects on the desk. The central and upper areas are completely clean, empty negative space. Cinematic soft lighting, professional color grading. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.',
    voiceText: 'Thị trường Web Developer hiện tại đang chứng kiến tỷ lệ chọi đỏ rực. Hàng ngàn CV chen chúc cho một vị trí Fresher.'
  },
  {
    id: 4,
    imagePrompt: 'An ultra-realistic cinematic photo of a modern high-tech server room with rows of server racks. The server racks are in sharp focus, showing clean white and silver-gray structures with subtle blinking deep red led indicators. The entire background is sharp and clear with fully visible details, no blur, no bokeh. The center of the frame is clean and uncluttered. No floating nodes, no digital lines, no graphic diagrams, no charts. Premium technology aesthetic, soft studio lighting, clean gradients, 8k resolution. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.',
    voiceText: 'Trong khi đó, các doanh nghiệp lớn, ngân hàng, công ty thương mại điện tử đang ngập trong dữ liệu thô và họ cực kỳ thiếu kỹ sư xử lý Big Data.'
  },
  {
    id: 5,
    imagePrompt: 'An ultra-realistic 3D render of a clean, minimalist futuristic technology laboratory background. The environment is extremely minimal, showing soft silver-gray walls and a subtle glowing red accent line in the far distance. No floating code, no database blocks, no graphics. The entire background is in sharp focus with fully visible details, no blur, no bokeh, providing a clean, uncluttered canvas for UI overlay. Masterpiece, premium tech-grey style. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.',
    voiceText: 'Lợi thế lớn nhất của Software Engineer khi chuyển sang DE là gì? Bạn đã đi được năm mươi phần trăm chặng đường rồi.'
  },
  {
    id: 6,
    imagePrompt: 'An ultra-realistic 3D render of a futuristic clean virtual technology room. The environment is highly minimal, with soft silver-white gradients, clean metallic textures, and a subtle glowing red ambient light. No floating network nodes, no digital diagrams, no lines. The entire background is in sharp focus with fully visible details, no blur, no bokeh. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.',
    voiceText: 'Chỉ cần đắp thêm năm mươi phần trăm kiến thức dữ liệu lớn còn lại như Spark, Airflow, và Kafka...'
  },
  {
    id: 7,
    imagePrompt: 'An ultra-realistic photo of a confident and smiling young Vietnamese male engineer in smart casual clothes, walking forward. He is positioned on the right third of the frame, looking self-assured. The left side of the frame shows a clean, spacious, high-end corporate office lobby with glass walls and indoor plants. The entire scene is in sharp focus with clear details, no blur, no bokeh. Soft natural daylight, cinematic lighting, clean gray and silver palette with red accents. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.',
    voiceText: 'Đừng để bản thân kẹt lại trong vùng bão hòa. Hãy nâng cấp sự nghiệp với Data Engineer ngay.'
  },
  {
    id: 8,
    imagePrompt: 'An ultra-realistic 3D mockup of a modern digital tablet lying flat on a sleek metallic silver desk, positioned in the lower third of the frame. The tablet screen shows a clean abstract tech pattern glowing in deep red and silver-white. The upper and middle areas of the frame are a clean, empty, minimal silver-gray gradient background, in sharp focus with clear details, no blur, no bokeh. High-end product photography style, clean reflections, photorealistic texture. No text, no letters, no words, no logos on the tablet cover. Aspect ratio 9:16.',
    voiceText: 'Bình luận ngay chữ D E dưới video này để nhận lộ trình chi tiết từ Tech Lead Rikkeisoft!'
  }
];


// Helper to make POST request using native HTTPS
function postRequest(url, headers, body) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const options = {
      hostname: parsedUrl.hostname,
      path: parsedUrl.pathname + parsedUrl.search,
      method: 'POST',
      headers: headers
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    });

    req.on('error', (err) => reject(err));
    req.write(JSON.stringify(body));
    req.end();
  });
}

// Helper to make GET request using native HTTPS
function getRequest(url, headers) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const options = {
      hostname: parsedUrl.hostname,
      path: parsedUrl.pathname + parsedUrl.search,
      method: 'GET',
      headers: headers
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    });

    req.on('error', (err) => reject(err));
    req.end();
  });
}

// Helper to download binary file (handles HTTP redirects recursively)
function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    function get(targetUrl) {
      https.get(targetUrl, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          get(res.headers.location);
        } else if (res.statusCode === 200) {
          const file = fs.createWriteStream(destPath);
          res.pipe(file);
          file.on('finish', () => {
            file.close();
            resolve();
          });
          file.on('error', (err) => {
            fs.unlink(destPath, () => {});
            reject(err);
          });
        } else {
          reject(new Error(`Failed to download file, status code: ${res.statusCode}`));
        }
      }).on('error', (err) => {
        reject(err);
      });
    }
    get(url);
  });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Function to call Gemini API (gemini-2.5-flash-image) with retry logic
async function generateGeminiImage(prompt, id) {
  if (!GEMINI_API_KEY) {
    console.warn(`[Skip] Gemini API Key missing. Skipping Image Scene ${id}.`);
    return false;
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${GEMINI_API_KEY}`;
  const headers = { 'Content-Type': 'application/json' };
  const body = {
    contents: [
      {
        parts: [
          {
            text: prompt
          }
        ]
      }
    ],
    generationConfig: {
      responseModalities: ['IMAGE']
    }
  };

  const maxAttempts = 5;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`Generating image for Scene ${id} via Gemini (Attempt ${attempt}/${maxAttempts})...`);
      const res = await postRequest(url, headers, body);
      
      if (res && res.error) {
        if (res.error.code === 429) {
          const waitTime = 30 * attempt;
          console.warn(`Rate limit 429 for Scene ${id}. Waiting ${waitTime}s before retry...`);
          await sleep(waitTime * 1000);
          continue;
        } else {
          console.error(`Gemini Error for Scene ${id}:`, res.error.message || JSON.stringify(res.error));
          return false;
        }
      }

      if (res.candidates && res.candidates[0] && res.candidates[0].content && res.candidates[0].content.parts[0]) {
        const part = res.candidates[0].content.parts[0];
        if (part.inlineData && part.inlineData.data) {
          const base64Bytes = part.inlineData.data;
          const buffer = Buffer.from(base64Bytes, 'base64');
          const destPath = path.join(assetsDir, `scene${id}_bg.png`);
          fs.writeFileSync(destPath, buffer);
          console.log(`Successfully generated image for Scene ${id}: ${destPath}`);
          return true;
        }
      }
      
      console.error(`Failed to generate image for Scene ${id} on attempt ${attempt}:`, JSON.stringify(res));
      if (attempt < maxAttempts) {
        console.log(`Retrying in 15s...`);
        await sleep(15000);
      }
    } catch (error) {
      console.error(`Error on attempt ${attempt} for Scene ${id}:`, error.message);
      if (attempt < maxAttempts) {
        console.log(`Retrying in 15s...`);
        await sleep(15000);
      }
    }
  }
  return false;
}

// Function to call Vbee TTS API with dynamic voice code and poll until complete
async function generateVbeeVoice(text, id, voiceCode) {
  const destPath = path.join(assetsDir, `scene${id}_voice.mp3`);
  if (fs.existsSync(destPath)) {
    console.log(`[Skip] Voiceover file already exists for Scene ${id}: ${destPath}`);
    return true;
  }

  if (!VBEE_API_KEY || !VBEE_APP_ID) {
    console.warn(`[Skip] Vbee credentials missing (API Key/App ID). Skipping Voice Scene ${id}.`);
    return false;
  }

  // Map legacy code to correct active Vbee code if fallback is used
  let activeVoiceCode = voiceCode || VBEE_VOICE;
  if (activeVoiceCode === 'hn_male_manhdung_news_48k-fh') {
    activeVoiceCode = 'hn_male_manhdung_news_48k-fhg';
  }

  const createUrl = 'https://vbee.vn/api/v1/tts';
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${VBEE_API_KEY}`
  };
  
  const body = {
    inputText: text,
    appId: VBEE_APP_ID,
    voiceCode: activeVoiceCode,
    audioType: 'mp3',
    callbackUrl: 'https://example.com/callback'
  };

  try {
    console.log(`Sending Vbee TTS request for Scene ${id}...`);
    const res = await postRequest(createUrl, headers, body);
    if (res && res.status === 1 && res.result && res.result.request_id) {
      const requestId = res.result.request_id;
      console.log(`Request created successfully for Scene ${id}. Request ID: ${requestId}. Polling for completion...`);
      
      const checkUrl = `https://vbee.vn/api/v1/tts/${requestId}`;
      
      // Poll every 2 seconds, max 45 attempts (90 seconds)
      for (let attempt = 1; attempt <= 45; attempt++) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const pollRes = await getRequest(checkUrl, headers);
        if (pollRes && pollRes.result) {
          const status = pollRes.result.status;
          console.log(`Scene ${id} voice polling: ${status} (${pollRes.result.progress || 0}%)`);
          
          if (status === 'SUCCESS' && pollRes.result.audio_link) {
            const destPath = path.join(assetsDir, `scene${id}_voice.mp3`);
            console.log(`Vbee generation success for Scene ${id}. Downloading audio file...`);
            await downloadFile(pollRes.result.audio_link, destPath);
            console.log(`Successfully generated and saved voice: ${destPath}`);
            return true;
          } else if (status === 'FAILED') {
            console.error(`Vbee generation failed for Scene ${id}:`, pollRes.result);
            return false;
          }
        }
      }
      console.error(`Vbee generation timed out for Scene ${id}.`);
      return false;
    } else {
      console.error(`Failed to create Vbee voice request for Scene ${id}:`, res);
      return false;
    }
  } catch (error) {
    console.error(`Error calling Vbee TTS API for Scene ${id}:`, error.message);
    return false;
  }
}

// Main execution block
async function main() {
  console.log('--- Starting Asset Generation Script ---');
  
  if (!GEMINI_API_KEY && (!VBEE_API_KEY || !VBEE_APP_ID)) {
    console.log('\n[INFO] No API keys detected in your environment or .env file.');
    console.log('To run this script fully, create a .env file inside the anti-video folder with:');
    console.log('GEMINI_API_KEY=your_key');
    console.log('VBEE_API_KEY=your_key');
    console.log('VBEE_APP_ID=your_app_id');
    console.log('\nCurrently skipping all generations (placeholders are already in place).');
    return;
  }

  // Resolve voice model dynamically using Gemini based on script descriptions
  const voiceDesc = getVoiceRequirementFromScript();
  const selectedVoiceCode = await selectVoiceCodeUsingGemini(voiceDesc);

  for (const scene of scenes) {
    await generateGeminiImage(scene.imagePrompt, scene.id);
    await generateVbeeVoice(scene.voiceText, scene.id, selectedVoiceCode);
  }
  
  console.log('--- Finished Asset Generation Script ---');
}

main();
