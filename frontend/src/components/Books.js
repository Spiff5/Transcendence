import { useState, useEffect } from "react";
import styles from "./Components.module.css"

/* RESPONSIVE PAGE SIZE */
function usePageSize() {
	const [pageSize, setPageSize] = useState(4);

	useEffect(() => {
		function update() {
			const w = window.innerWidth;

			if (w > 1400) setPageSize(12);
			else if (w > 1100) setPageSize(10);
			else if (w > 768) setPageSize(6);
			else setPageSize(4);
		}

		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, []);

	return pageSize;
}

/* BOOK CARD */
function Book({ book, setOpenedBook }) {
	return (
		<div className={styles.book} onClick={() => setOpenedBook(book.id)}>
			{book.cover_url ? (
				<img
					src={`${window.location.origin}${book.cover_url}`}
					alt="Cover"
					className={styles.coverImage}
				/>
			) : (
				<>
					<h3><i>{book.title}</i></h3>
					<h3>{book.author}</h3>
				</>
			)}
		</div>
	);
}

/* BOOK LIST */
function Books({ books, filter, genre, setOpenedBook }) {
	const PAGE_SIZE = usePageSize();
	const [page, setPage] = useState(0);

	useEffect(() => {
		setPage(0);
	}, [PAGE_SIZE]);

	let list =
		genre === "Tous les livres"
			? books
			: books.filter((b) => b.genres.includes(genre));

	if (filter) {
		const f = filter.toLowerCase();
		list = list.filter(
			(b) =>
				b.title.toLowerCase().includes(f) ||
				b.author.toLowerCase().includes(f)
		);
	}

	if (list.length === 0) return <div />;

	const start = page * PAGE_SIZE;
	const end = start + PAGE_SIZE;
	const displayedList = list.slice(start, end);

	const numberOfPages = Math.ceil(list.length / PAGE_SIZE);

	function handleLeft() {
		setPage((p) => Math.max(0, p - 1));
	}

	function handleRight() {
		if ((page + 1) * PAGE_SIZE < list.length) {
			setPage((p) => p + 1);
		}
	}

	return (
        <>
            <div className={styles.category}>
    
                <div className={styles.booksWrapper}>
                    {list.length > PAGE_SIZE && (
                        <button className={styles.navBtn} onClick={handleLeft}>
							{"<"}
                        </button>
                    )}
    
                    <ol className={styles.bookList}>
                        {displayedList.map((book) => (
                            <li key={book.id}>
                                <Book
                                    book={book}
                                    setOpenedBook={setOpenedBook}
                                />
                            </li>
                        ))}
                    </ol>
    
                    {list.length > PAGE_SIZE && (
                        <button className={styles.navBtn} onClick={handleRight}>
							{">"}
                        </button>
                    )}
                </div>
    
            </div>
    
            {list.length > PAGE_SIZE && (
                <p>
                    {page + 1} / {numberOfPages}
                </p>
            )}
        </>
    );
}

export default Books;
