describe('API Routes', () => {
    let server;

    beforeAll(async () => {
        // Import the app and start the server
        const app = require('../../backend/src/app');
        server = app.listen(3000);
    });

    afterAll(async () => {
        // Close the server after tests
        server.close();
    });

    it('should return a list of resources', async () => {
        const response = await fetch('http://localhost:3000/api/resources');
        const data = await response.json();

        expect(response.status).toBe(200);
        expect(Array.isArray(data)).toBe(true);
    });

    it('should create a new resource', async () => {
        const newResource = { name: 'Test Resource', type: 'CPU', value: 75 };
        const response = await fetch('http://localhost:3000/api/resources', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newResource),
        });
        const data = await response.json();

        expect(response.status).toBe(201);
        expect(data.name).toBe(newResource.name);
    });

    it('should return a 404 for non-existent routes', async () => {
        const response = await fetch('http://localhost:3000/api/non-existent');
        expect(response.status).toBe(404);
    });
});