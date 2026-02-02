import { Link, Outlet } from 'react-router-dom';

function Users() {
    const users = [
        { id: 1, name: 'King' },
        { id: 2, name: 'Queen' },
        { id: 3, name: 'Prince' },
    ];
    return (
        <div>
            <h2>Users List</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <Link to={`/users/${user.id}`}>{user.name}</Link>
                    </li>
                ))}
            </ul>
            <Outlet context={{ users }} />
        </div>
    );
}
export default Users;
