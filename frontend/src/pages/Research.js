import Categories from '../components/Categories.js';
import useGlobalData from '../context/GlobalData';
import BookWindow from '../components/BookWindow.js';
import { useState, useEffect } from 'react';
import {useLocation} from 'react-router-dom';
import styles from "./Pages.module.css";

function CheckBoxes({setDislayedGenres})
{
	const	{ books } = useGlobalData();
	const	[checkArray, setCheckArray] = useState([]);

	const genres = [...new Set(books.map((b) => b.genres))];
	
	useEffect(() =>
	{
		const genres = [...new Set(books.map((b) => b.genres))];
		setCheckArray(new Array(genres.length).fill(true));
	},[books]);

	function handleChange(newValue, index)
	{
		const	nextArray = checkArray.map((oldValue, i) =>
			{
				if (index === i)
					return (newValue);
				return (oldValue);
			});
		setCheckArray(nextArray);
	}

	let checkBoxes = genres.map((genre, i) => (
        <div className={styles.checkboxItem} key={genre}>
          <input
            type="checkbox"
            id={`genre-${i}`}
            name={genre}
            checked={checkArray[i]}
            onChange={e => handleChange(e.target.checked, i)}
          />
          <label htmlFor={`genre-${i}`}>{genre}</label>
        </div>
    ));

	useEffect(() =>
	{
		const genres = [...new Set(books.map((b) => b.genres))];

		if (checkArray.filter(value => (value === false)).length === 0)
			setDislayedGenres(["Tous les livres", ...genres]);
		else
		{
			let nextGenres = genres.filter((genre, i) => (checkArray[i]));
			setDislayedGenres(nextGenres);
		}
	},[books, setDislayedGenres, checkArray]);

	return (
		<div>
			{checkBoxes}
		</div>
	);
}

function Filters({filter, setFilter, setDislayedGenres})
{
	function handleChange(e)
	{
		if (e.target.value.length < 100)
			setFilter(e.target.value);
	}

	return (
	<div className={styles.filters}>
		<input
			type="search"
			id="filter"
			autocomplete = "on"
			className={styles.inputResearch}
			placeholder="Rechercher un livre ou un·e auteur·ice"
			value={filter}
			onChange={handleChange}
		/>
        <div className={styles.filterCheckbox}>
            <CheckBoxes
                setDislayedGenres={setDislayedGenres}
            />
        </div>
	</div>);
}

function ResearchPage()
{
	const	location = useLocation();
	let	tmp = "";
	if (location?.state?.input)
		tmp = location.state.input;
	const	[filter, setFilter] = useState(tmp);
	const	[displayedGenres, setDislayedGenres] = useState([]);
	const	[openedBook, setOpenedBook] = useState(-1);
	const	{ books, loading, error } = useGlobalData();

	if (loading)
		return <p>Chargement des données...</p>;
	if (error)
		return <p>Erreur API: {error.message}</p>;

	return (
		<div className={styles.research}>
            <div className={styles.researchLayout}>
                <Filters
                    filter={filter}
                    setFilter={setFilter}
                    setDislayedGenres={setDislayedGenres}
                />
                <Categories
                    books={books}
                    displayedGenres={displayedGenres}
                    filter={filter}
                    setOpenedBook={setOpenedBook}
                />
                {(openedBook !== -1) && 
                    <BookWindow
                        book={books[openedBook - 1]}
                        setOpenedBook={setOpenedBook}
                />}
            </div>
		</div>
	);
}

export default ResearchPage;
