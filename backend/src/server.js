import express from 'express'
import { env } from './lib/env.js'


const app = express()
app.listen(env.PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
});
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

export default app;
