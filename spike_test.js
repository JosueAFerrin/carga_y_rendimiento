import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
    stages: [
        { duration: '5s', target: 10 },   // Inicial
        { duration: '5s', target: 100 },  // Pico repentino
        { duration: '10s', target: 100 }, // Mantener
        { duration: '10s', target: 0 },   // Enfriar
    ],
};

export default function () {
    http.get('http://localhost:3000/api/hello');
    sleep(1);
}
