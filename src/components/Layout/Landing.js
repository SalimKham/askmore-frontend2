import React, { Component } from 'react';
import { Link } from 'react-router-dom';

export default class Landing extends Component {
    render() {
        const loggedIn = !!localStorage.jwtToken;

        return (
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-md-9 col-lg-7 text-center py-5 wrapper fadeInDown">
            <span
                className="badge rounded-pill border px-3 py-2 mb-4"
                style={{ color: 'var(--color-add)' }}
            >
              Welcome
            </span>

                        <h1 className="display-4 fw-bold mb-3">
                            Welcome to <span style={{ color: 'var(--color-add)' }}>Ask More</span>
                        </h1>

                        <p className="lead text-secondary mb-5">You are one step ahead.</p>

                        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                            {loggedIn ? (
                                <Link to="/tutorials/1" className="btn btn-add btn-lg rounded-pill px-5 shadow-sm">
                                    Go to tutorials <i className="bi bi-arrow-right ms-2"></i>
                                </Link>
                            ) : (
                                <>
                                    <Link to="/Register" className="btn btn-add btn-lg rounded-pill px-5 shadow-sm">
                                        Sign up
                                    </Link>
                                    <Link to="/login" className="btn btn-outline-dark btn-lg rounded-pill px-5">
                                        Log in
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}