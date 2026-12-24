import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import { logout } from '../../actions/userActions';

import { getProfile } from '../../actions/profileActions';
import { SERVER_URL } from '../../actions/types';
import Chat from '../chat/Chat';
import './header.css';

class Header extends Component {
    state = { menuOpen: false };

    toggleMenu = () => {
        this.setState(prev => ({ menuOpen: !prev.menuOpen }));
    };

    logout() {
        this.props.logout();
    }
    render() {
        const loggedIn = !!localStorage.jwtToken;
        const user = this.props.user.user || {};
        const image = user.photo ? SERVER_URL + user.photo.split(" ")[0] : "/images/no-avatar.th.png";

        return (
            <div>
                <header className="app-header">
                    <div className={"collapse header-panel" + (this.state.menuOpen ? " show" : "")} id="navbarHeader">
                        <div className="container">
                            <div className="row g-4 py-4 justify-content-between">
                                <div className="col-md-7">
                                    <h5 className="header-title fw-bold text-uppercase mb-3">About</h5>
                                    <p className="text-white fw-semibold mb-3">
                                        <span className="text-white-50 fw-normal">Developed by </span>
                                        KHAMADJ NASR EDDINE
                                    </p>
                                    <ul className="list-unstyled d-grid gap-2 mb-0">
                                        <li>
                                            <i className="bi bi-envelope me-3 text-white-50"></i>
                                            <a href="mailto:salim.kham@yandex.ru" className="link-light text-decoration-none">
                                                salim.kham@yandex.ru
                                            </a>
                                        </li>
                                        <li>
                                            <i className="bi bi-github me-3 text-white-50"></i>
                                            <a href="https://github.com/SalimKham" target="_blank" rel="noopener noreferrer" className="link-light text-decoration-none">
                                                github.com/SalimKham
                                            </a>
                                        </li>
                                        <li>
                                            <i className="bi bi-globe me-3 text-white-50"></i>
                                            <a href="https://portfolio.kham.info" target="_blank" rel="noopener noreferrer" className="link-light text-decoration-none">
                                                portfolio.kham.info
                                            </a>
                                        </li>
                                        <li>
                                            <i className="bi bi-telephone me-3 text-white-50"></i>
                                            <a href="tel:+213561442114" className="link-light text-decoration-none">
                                                +213 561442114
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                                {loggedIn && (
                                    <div className="col-md-4 col-lg-3">
                                        <div className="user-card text-center p-3">
                                            <img alt="Your avatar" className="user-avatar rounded-circle mb-3" src={image} />
                                            <div className="d-grid gap-2">
                                                <a href={"/profile/" + user.id + "/1"} className="btn btn-menu">
                                                    <i className="bi bi-person me-2"></i>Profile
                                                </a>
                                                <Link to="/profile" className="btn btn-menu">
                                                    <i className="bi bi-envelope me-2"></i>Mail
                                                </Link>
                                                <button type="button" className="btn btn-menu" onClick={this.logout.bind(this)}>
                                                    <i className="bi bi-box-arrow-right me-2"></i>Logout
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <nav className="navbar navbar-dark header-bar shadow-sm">
                        <div className="container">
                            <Link to="/" className="navbar-brand d-flex align-items-center">
                                <img alt="Home" src="/images/logo.png" />
                            </Link>
                            <button className="navbar-toggler" type="button" onClick={this.toggleMenu} aria-controls="navbarHeader" aria-expanded={this.state.menuOpen} aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                        </div>
                    </nav>
                </header>
                {loggedIn && <Chat />}
            </div>
        );
    }
}

const mapStateToProps = state => ({
    user: state.security
});

export default connect(mapStateToProps, { getProfile, logout })(Header);