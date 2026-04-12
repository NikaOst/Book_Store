import { connect } from 'react-redux';
import styles from './styles.module.css';
import { useEffect } from 'react';

function StatisticPanel({ statistics }) {
  useEffect(() => {}, []);

  return (
    <div className={styles.statisticsContainer}>
      <div className={styles.statistics}>
        {' '}
        <span>Всего книг: {statistics.totalBooks}</span>
        <span>Доступно книг сейчас: {statistics.availableBooks}</span>
        <span>Выдано книг всего: {statistics.borrowedBooks}</span>
        <span>Читатели с книгами на руках: {statistics.activeReadersCount}</span>
        {statistics.mostPopularAuthor.name && (
          <span>
            Популярный автор: {statistics.mostPopularAuthor.name} -{' '}
            {statistics.mostPopularAuthor.booksCount} книг
          </span>
        )}
      </div>

      <div>
        {Object.entries(statistics.booksByDecade).map(([decade, count]) => (
          <div key={decade}>
            <span>
              {decade}: {count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    statistics: state.statistics,
  };
};
export default connect(mapStateToProps)(StatisticPanel);
