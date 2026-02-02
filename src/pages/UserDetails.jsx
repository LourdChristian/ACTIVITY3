import { useParams, useOutletContext } from 'react-router-dom';

function UserDetails() {
    const { id } = useParams();
    const { users } = useOutletContext();

    const user = users.find((user) => user.id === Number(id));

    return (
        <div>
            <h3>User Details Page</h3>
            {user ? (
                <p>
                    You clicked on user with an ID {id} owned by {user.name}
                </p>
            ) : (
                <p>User not found</p>
            )}
        </div>
    );
}
export default UserDetails;
