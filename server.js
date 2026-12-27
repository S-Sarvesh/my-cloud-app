const http = require("node:http");
const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My Cloud App</title>
  <style>
    body { background: #edf2fa; font: 16px Arial; text-align: center; }
    main { background: white; margin: 40px auto; width: 390px;
           padding: 28px; border-radius: 14px; color: #172e53; }
    h1 { font-size: 26px; margin: 0 0 24px; }
    input, button { padding: 10px; font-size: 16px; border-radius: 5px; }
    input { border: 1px solid #8697ad; }
    button { background: #205ac1; color: white; border: 0; }
    p { font-size: 21px; font-weight: bold; margin-bottom: 0; }
  </style>
</head>
<body>
  <main>
    <h1>Welcome to My Cloud App</h1>
    <form>
      <input id="name" placeholder="Enter your name" required>
      <button type="submit">Submit</button>
    </form>
    <p id="result" aria-live="polite"></p>
  </main>
  <script>
    document.querySelector("form").onsubmit = function (event) {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      const result = document.getElementById("result");
      result.textContent = name ? "Hello, " + name + "!" : "Enter a name.";
    };
  </script>
</body>
</html>`;

http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(page);
}).listen(process.env.PORT || 3000, "0.0.0.0");
