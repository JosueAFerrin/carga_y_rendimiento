import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {
    vus: 20,
    duration: '15s',
};

export default function () {
    // GET request
    const getRes = http.get('http://localhost:3000/api/hello');
    check(getRes, {
        'GET status is 200': (r) => r.status === 200,
    });

    // POST request
    const postPayload = JSON.stringify({ nombre: 'Josue', mensaje: 'Desde POST' });
    const postParams = { headers: { 'Content-Type': 'application/json' } };
    const postRes = http.post('http://localhost:3000/api/data', postPayload, postParams);
    check(postRes, {
        'POST status is 200 or 201': (r) => r.status === 200 || r.status === 201,
    });

    sleep(1);
}
