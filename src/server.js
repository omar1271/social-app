import http from 'http';
import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';
import { initSocket } from './utils/socket.js';


dotenv.config();
const server = http.createServer(app);
const io = initSocket(server);


const PORT = process.env.PORT || 4000;


async function start(){
try{
await connectDB();
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}catch(err){
console.error(err);
process.exit(1);
}
}


start();