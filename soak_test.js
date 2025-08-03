import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
    stages: [
        { duration: '5s', target: 30 },   // Subida
        { duration: '50s', target: 30 },  // Carga sostenida
        { duration: '5s', target: 0 },    // Bajada
    ],
};

export default function () {
    http.get('http://localhost:3000/api/hello');
    sleep(1);
}
