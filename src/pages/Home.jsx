import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div className="m-10 justify-center items-center">
      <h1 className="text-3xl font-bold underline">
        <ul>
          <li>
            <Link to="/admin/dashboard">Admin</Link>
          </li>
          <li>
            <Link to="/jury/dashboard">Jury</Link>
          </li>
          <li>
            <Link to="/students/dashboard">Student</Link>
          </li>
          <li>
            <Link to="/master/dashboard">Master</Link>
          </li>
        </ul>
      </h1>
    </div>
  )
}