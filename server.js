import { fastify } from 'fastify'
import { DataBase } from './database-postgresql.js'

const server = fastify()

const dataBase = new DataBase() 

server.post('/movies', async (request, reply) => {
    const { title, description, duration } = request.body
    const movie = {
        title,
        description,
        duration
    }
    await dataBase.addMovies(movie)
    return reply.status(201).send()
})

server.get('/movies', async (request) => {
    const query = request.query.search
    return await dataBase.showMovies(query)
})

server.put('/movies/:id', async (request, reply) => {
    const idVideo = request.params.id
    const { title, description, duration } = request.body

    await dataBase.changeMovies(
        idVideo,
        {
            title,
            description,
            duration
        }
    )
    return reply.status(204).send()
})

server.delete('/movies/:id', async(request, reply) => {
    const id = request.params.id
    await dataBase.deleteMovies(id)
    return reply.status(204).send()
})

server.listen({
    host: '0.0.0.0',
    port: process.env.PORT ?? 3333
})