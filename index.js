import express from 'express';
const app = express();
const movies = [
    { title: 'Movie A', genre: 'Sci-Fi' },
    { title: 'Movie B', genre: 'Romance' }
 ];

 app.get('/search', (req, res) => {
   const genre = req.query.genre;
   const results = movies.filter(m => m.genre === genre);
   res.send(results);
 });
app.listen(3000, () => console.log('Server running on port 3000'));
