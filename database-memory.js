import { randomUUID } from 'node:crypto'

export class DataBase {
    movies = new Map();

    addMovies(movie) {
        const id = randomUUID();
        this.movies.set(id, movie);
    }

    showMovies(query) {
        return Array.from(this.movies.entries()).map((videoArray) => {
            const idVideo = videoArray[0]
            const video = videoArray[1]
            return {
                idVideo,
                ...video
            }
        })
        .filter((video) =>{
            if(query){
                return video.title.includes(query)
            }
            return true
        })
    }

    changeMovies(id, movie) {
        this.movies.set(id, movie);
    }

    deleteMovies(id) {
        this.movies.delete(id);
    }
}