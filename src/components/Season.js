import { useState, useReducer } from 'react';
import { useQuery } from 'graphql-hooks';
import { DEFAULT_QUERY } from '../queries';
import { initialBusters, seasonBusters } from '../reducers/seasonBusters';
import { createScatterData } from './utils/createScatterData';
import { createYearScatterData } from './utils/createYearScatterData';
import useWindowSize from '../hooks/useWindowSize';
import { Loading } from './common/Loading';
import { Error } from './common/Error';
import { BusterList } from './season/BusterList';
import { SeasonTitle } from './season/SeasonTitle';
import { SelectedBuster } from './season/SelectedBusters';
import { BusterScatter } from './graphs/BusterScatter';
import { BusterYearScatter } from './graphs/BusterYearScatter';

export const Season = () => {
  const currentYear = new Date().getFullYear().toString();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const { loading, error, data } = useQuery(DEFAULT_QUERY);
  const [showMenu, setShowMenu] = useState(true);
  const [userSelectedBusters, dispatchUserSelectedBusters] = useReducer(
    seasonBusters,
    initialBusters,
  );
  const { width } = useWindowSize();
  const toggleMenu = () => setShowMenu(!showMenu);

  if (loading) return <Loading />;
  if (error) return <Error />;

  const years = Array.from(
    new Set([
      currentYear,
      ...data.busters.flatMap(buster =>
        (buster.datesWon || []).map(date => String(date).slice(0, 4)),
      ),
    ]),
  ).sort((a, b) => Number(b) - Number(a));
  const bustersForYear = data.busters
    .map(buster => ({
      ...buster,
      datesWon: (buster.datesWon || []).filter(date =>
        String(date).startsWith(selectedYear),
      ),
    }))
    .filter(buster => buster.datesWon.length > 0);
  const selectedBustersForYear = userSelectedBusters.map(selectedBuster => {
    const buster = data.busters.find(item => item.id === selectedBuster.id);
    return {
      ...buster,
      fill: selectedBuster.fill,
      shape: selectedBuster.shape,
      datesWon: (buster?.datesWon || []).filter(date =>
        String(date).startsWith(selectedYear),
      ),
    };
  });
  const d = createScatterData(selectedBustersForYear, selectedYear);
  const yd = createYearScatterData(selectedBustersForYear, selectedYear);

  return (
    <div>
      <div className={showMenu ? 'stats' : 'stats_collapsed'}>
        <BusterList
          showMenu={showMenu}
          toggleMenu={toggleMenu}
          width={width}
          busters={bustersForYear}
          dispatchUserSelectedBusters={dispatchUserSelectedBusters}
          userSelectedBusters={userSelectedBusters}
        />
        <div className={showMenu ? 'right' : 'right_collapsed'}>
          <SeasonTitle
            busters={userSelectedBusters}
            year={selectedYear}
            years={years}
            onYearChange={setSelectedYear}
          />
          <h2>Monthly Breakdown</h2>
          <BusterScatter
            data={d}
            busters={selectedBustersForYear}
            year={selectedYear}
          />
          <SelectedBuster
            showMenu={showMenu}
            userSelectedBusters={selectedBustersForYear}
          />
          <h2>Yearly Breakdown</h2>
          <BusterYearScatter
            data={yd}
            busters={selectedBustersForYear}
            year={selectedYear}
          />
        </div>
      </div>
    </div>
  );
};
