require("dotenv").config();
const express = require("express");
const axios = require("axios");
const app = express();
app.use(express.json());

const EMAIL = "rohan1032.be23@chitkara.edu.in";
const PORT = process.env.PORT || 3000;



function fibonacci(n) {
  let res = [0, 1];
  for (let i = 2; i < n; i++) {
    res.push(res[i - 1] + res[i - 2]);
  }
  return res.slice(0, n);
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function hcf(arr) {
  return arr.reduce((a, b) => gcd(a, b));
}

function lcm(arr) {
  return arr.reduce((a, b) => (a * b) / gcd(a, b));
}


app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

// Main BFHL API
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    let data;

    if (body.fibonacci !== undefined) {
      data = fibonacci(body.fibonacci);

    } else if (body.prime !== undefined) {
      data = body.prime.filter(isPrime);

    } else if (body.lcm !== undefined) {
      data = lcm(body.lcm);

    } else if (body.hcf !== undefined) {
      data = hcf(body.hcf);

    } else if (body.AI !== undefined) {
  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.API_KEY}`,
    {
      contents: [
        {
          parts: [{ text: body.AI + ". Answer in one word only." }]
        }
      ]
    }
  );

  data = response.data.candidates[0].content.parts[0].text
    .trim()
    .replace(/[^a-zA-Z]/g, "");
}




    else {
      return res.status(400).json({
        is_success: false,
        error: "Invalid request"
      });
    }

    res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: data
    });

  } 
//   catch (err) {
//     res.status(500).json({
//       is_success: false,
//       error: "Internal server error"
//     });
//   }
catch (err) {
  console.error(err.response?.data || err.message);
  res.status(500).json({
    is_success: false,
    error: "Internal server error"
  });
}
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});