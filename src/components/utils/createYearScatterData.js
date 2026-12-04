import moment from 'moment';
import { createScatterXaxis } from './createScatterXaxis';

export const createYearScatterData = (busters, year) => {
  if (!busters) return [];

  const dates = createScatterXaxis(year);
  const defaultData = dates.map(d => ({
    x: d,
    y: -1,
  }));
  const busterData = busters.map(b => {
    return dates
      .map(d => ({
        x: d,
        y: getY(b.datesWon, d),
        u: b.username,
        f: b.fill,
      }))
      .filter(i => i.y !== 0);
  });

  return {
    defaultData,
    busterData,
  };
};

const getY = (dates, date) => {
  const slicer = date.slice(0, 4);
  const filteredDates = dates.filter(d => d.startsWith(slicer));
  const formatDates = filteredDates.map(d => moment(d).format('YYYY-MM-DD'));
  const dateIndex = formatDates.indexOf(date);

  return dateIndex + 1;
};
