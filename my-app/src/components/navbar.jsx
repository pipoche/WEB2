import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
    return (
        <div className="container mt-3">
            <ul className="nav nav-pills">
                <li className="nav-item">
                    <Link className="nav-link" to="/apropos">À propos </Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/departs">Départements</Link>
                </li>

            </ul>
            <hr />
        </div>
    );
}

export default Navbar;
