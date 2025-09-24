import './style.css';
import { Outlet, useParams, useSearchParams } from 'react-router-dom';

export const Posts = () => {
  const Params = useParams();
  const { id } = Params;
  const [qs] = useSearchParams();

  return (
    <div>
      <h1>
        Post {`Para: ${id}`} {`QS: ${qs}`}
      </h1>
      <Outlet />
    </div>
  );
};
