// orval.config.ts
module.exports = {
    backend: {
        input: 'http://localhost:8080/openapi.json',
        output: {
            target: './src/lib/api/schema.gen.ts',
            client: 'react-query',
            prettier: true,
            override: {
                mutator: {
                    path: './src/lib/api/client.ts',
                    name: 'customInstance',
                },
            },
        },
    },
}
