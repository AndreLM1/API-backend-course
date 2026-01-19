export const moviesController = {
    get: (req, res) => {
        res.send('Movie');
    },
    post: (req, res) => {
        const createMovie = req.body;
        console.log(createMovie)
        res.json(createMovie);
    },
}