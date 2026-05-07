import Books from "./Books";
import styles from "./Components.module.css"

function Category({ books, filter, genre, setOpenedBook})
{
	return (
		<>
			<h1>{genre}</h1>
			<Books
				key={genre}
				books={books}
				filter={filter}
				genre={genre}
				setOpenedBook={setOpenedBook}
			/>
		</>
	);
}

function Categories({ books, filter, displayedGenres, setOpenedBook})
{
	let categoryNames;

	if (!books || books.length === 0)
		return <p>Aucun livre trouvé.</p>;

	if (displayedGenres !== [])
	{
		categoryNames = displayedGenres.map((genre, i) =>
		(
			<li key={i}>
				<Category
					books={books}
					filter={filter}
					genre={genre}
					setOpenedBook={setOpenedBook}
				/>
			</li>
		))
	}

	return (
		<ol className={styles.categories}>
			{categoryNames}
		</ol>
	);
}

export default Categories;
