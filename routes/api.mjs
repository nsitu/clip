
// import express Router
import express from 'express'
import fs from 'fs'
import path from 'path'

const clipboardFile = path.join(process.cwd(), 'clipboard.json')

const router = express.Router()

// update the stored clipboard text
router.post('/clipboard', async (req, res) => {
    fs.writeFileSync(clipboardFile, JSON.stringify(req.body));
    //await db.set("clipboard", req.body)
    res.send(req.body)
})

// send clipboard text to the frontend upon request
router.get('/clipboard', async (req, res) => {
    //  const clipboard = await db.get('clipboard')
    res.sendFile(clipboardFile)
})

// export the api routes for use elsewhere in our app 
// (e.g. in index.js )
export default router
