import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {
    vus: 10,
    duration: '10s',
};

export default function () {
    const url = 'http://localhost:3000/api/data';

    const payload = JSON.stringify({
        nombre: 'Josue',
        edad: 25,
        mensaje: 'Hola mundo desde k6',
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post(url, payload, params);

    check(res, {
        'status is 200 or 201': (r) => r.status === 200 || r.status === 201,
        'response body includes success': (r) => r.body.includes('success'),
    });

    sleep(1);
}
