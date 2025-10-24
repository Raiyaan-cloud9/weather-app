Weather App - Vanilla JS (Beginner step-by-step)

Files included:
- index.html
- style.css
- script.js

How to use:
1. Unzip the zip and open the project folder.
2. Open 'script.js' and replace the placeholder string YOUR_API_KEY_HERE with your actual OpenWeather API key.
   - Get a free key at: https://openweathermap.org/
3. Open 'index.html' in your browser:
   - Option A (quick): double-click index.html
   - Option B (recommended): open the folder in VS Code and use Live Server extension (Right-click index.html -> Open with Live Server)
4. Type a city (e.g., Kuala Lumpur) and click 'Get Weather' to see live weather.

Make it live online (Netlify quick method):
1. Go to https://app.netlify.com/drop
2. Drag the project folder (the folder containing index.html) onto the page.
3. Netlify will upload and give you a public URL.

Security note:
- Do NOT publish your API key in public GitHub repositories. For simple demo purposes it's okay temporarily, but for production use a server-side proxy or Netlify functions to hide the key.

If you want:
- I can convert this into a ZIP you can download (done here).
- I can also create instructions to deploy with a serverless function to hide the API key.
