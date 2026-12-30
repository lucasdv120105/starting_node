import { randomUUID } from 'node:crypto'
import { sql } from './db.js'

export class DataBase {
    movies = new Map();

    async addMovies(movie) {
        const id = randomUUID()
        const { title, description, duration } = movie
        await sql`INSERT INTO movies (id, title, description, duration) VALUES (${id}, ${title}, ${description}, ${duration})`
    }

    async showMovies(query) {
        if(query){
            return await sql`SELECT * FROM movies WHERE title ilike ${'%' + query + '%'}`
        }
        return await sql`SELECT * FROM movies`
    }

    async changeMovies(id, movie) {
        const { title, description, duration } = movie

        await sql`UPDATE movies SET title = ${title}, description = ${description}, duration = ${duration} WHERE id = ${id}`
    }

    async deleteMovies(id) {
        await sql`DELETE FROM movies WHERE id = ${id}`
    }
}