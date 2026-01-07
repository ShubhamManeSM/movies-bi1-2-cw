import useFetch from "../useFetch"

const Movies = () => {
  const { data, loading, error } = useFetch("http://localhost:3001/movies");

  // console.log(data)

  return(
    <div>
      <ul>
        {data?.map(movie => (
          <li key={movie._id}>{movie.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default Movies;