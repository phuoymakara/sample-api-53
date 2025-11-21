import express from 'express';
import cors from 'cors';

const app = express();

const PORT = 4006;
app.use(cors());
app.use(express.json());
/**
 * Route: GET /api/hello
 * Description: A simple endpoint that returns a JSON greeting.
 */
app.post('/api/bakong', async (req, res) => {
    try {
        // Making a request to the external NBC Bakong API
        // Note: Native 'fetch' is available in Node.js v18+. AA
        const {md5} = req.body;
        if(!md5){
            return res.status(400).json({
                message: "Bad Request: 'md5' parameter is required in the request body.",
                status: 'fail',
                data: null
            });
        }
        const response = await fetch("https://api-bakong.nbc.gov.kh/v1/check_transaction_by_md5", {
            method: "POST",
            headers: {
                // CAUTION: In production, store this token in an Environment Variable (.env)
                'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7ImlkIjoiMTc0MGU5NzE1YzkyNDQ2OSJ9LCJpYXQiOjE3NjM0ODA4NDcsImV4cCI6MTc3MTI1Njg0N30._4K32M7bBdy5Us8yVLUN6LXvfYoWystqYKYFcXo0rac`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                md5: md5//'ed05b1a9d0cb556af69639c5a4a30768'
            })
        });

        const data = await response.json();

        res.status(200).json({
            message: `Hello, Welcome to the small API.`,
            timestamp: new Date().toISOString(),
            status: 'success',
            data: data
        });
    } catch (error) {
        console.warn(error);
        // Standard Error objects serialize to {}, so we explicitly send the message
        res.status(500).json({
            error
        });
    }
});

// ---------------------------------------------
// Start the Server
// ---------------------------------------------

app.listen(PORT, () => {
    console.log(`\n🎉 Server is running successfully!`);
    console.log(`----------------------------------------`);
    console.log(`Local URL: http://localhost:${PORT}`);
    console.log(`Test Endpoint: http://localhost:${PORT}/api/hello`);
    console.log(`Test with Query: http://localhost:${PORT}/api/hello?name=Gemini`);
    console.log(`----------------------------------------\n`);
});

// To run this file, you must first initialize a Node.js project:
// 1. Create a package.json file: npm init -y
// 2. Install Express: npm install express
// 3. Add "type": "module" to your package.json to enable 'import' syntax.
// 4. Run the server: node server.js