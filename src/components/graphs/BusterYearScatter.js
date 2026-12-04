import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import moment from 'moment';
import { createXaxisTicks } from '../utils/createXaxisTicks';

const CustomTooltip = props => {
  console.log({ props });
  if (!props || !props.active) return null;
  return (
    <div
      style={{
        padding: '15px 10px',
        border: '1px solid lightgrey',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: `${props.payload[0].payload.f}`,
      }}
    >
      <div>{props.payload[0].payload.u}</div>
      <div>{props.payload[0].payload.y}</div>
      <div>{moment(props.payload[0].value).format('MM-DD')}</div>
    </div>
  );
};

const xFormat = date => moment(date).startOf('month').format('MMM');
export const BusterYearScatter = ({ busters, data, year }) => {
  const ticks = createXaxisTicks(year);
  const monthCount =
    Number(year) === new Date().getFullYear() ? new Date().getMonth() + 1 : 12;
  return (
    busters.length > 0 && (
      <div className="stats_graph">
        <ResponsiveContainer
          style={{ display: 'flex', justifySelf: 'flex-end' }}
          width={'100%'}
          height={400}
        >
          <ScatterChart
            width={900}
            height={400}
            margin={{
              top: 20,
              right: 20,
              bottom: 20,
              left: -20,
            }}
          >
            <Tooltip content={<CustomTooltip />} />
            <CartesianGrid />
            <XAxis
              scale={'point'}
              interval={0}
              tickFormatter={xFormat}
              tickCount={monthCount}
              ticks={ticks}
              allowDuplicatedCategory={false}
              allowDataOverflow={true}
              dataKey="x"
              type={'category'}
            ></XAxis>
            <YAxis
              domain={[0, 'auto']}
              allowDecimals={false}
              allowDataOverflow={true}
              type="number"
              dataKey="y"
              name="wins"
            />
            <Scatter
              name="wins"
              data={data.defaultData}
              fill={'none'}
              line
            ></Scatter>
            {busters.map((b, index) => {
              return (
                <Scatter
                  key={b.id}
                  name="wins"
                  data={data.busterData[index]}
                  fill={b.fill}
                  shape={b.shape}
                  line
                ></Scatter>
              );
            })}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    )
  );
};
