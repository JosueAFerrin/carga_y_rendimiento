import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {
    //Definimos las etapas del test, con un modelo staged
    stages: [
        { duration: '10s', target: 10 }, // Calentamiento
        { duration: '30s', target: 50 }, // Carga
        { duration: '10s', target: 0 }, // Enfriamiento
    ],
    //Umbrales de rendimiento
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% de las peticiones deben responder en menos de 500ms
        http_req_failed: ['rate<0.01'], // Menos del 1% de las peticiones deben fallar
    },
};

export default function () {

    const res = http.get('http://localhost:3000/api/hello');

    //Validar respuesta usando check
    check(res, {
        'status is 200': (r) => r.status === 200,
        'response time < 500ms': (r) => r.timings.duration < 500,
    });
    sleep(1); // Esperar 1 segundo entre peticiones
};
