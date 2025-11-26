import { Server } from 'socket.io';


let io;
export function initSocket(server) {
io = new Server(server, { cors: { origin: process.env.CLIENT_URL || '*' } });
io.on('connection', (socket) => {
console.log('socket connected', socket.id);
socket.on('join', room => socket.join(room));
socket.on('leave', room => socket.leave(room));
socket.on('chat:send', (payload) => {
// payload = { toRoom, message }
io.to(payload.toRoom).emit('chat:message', payload);
});
socket.on('disconnect', () => console.log('socket disconnected', socket.id));
});
return io;
}