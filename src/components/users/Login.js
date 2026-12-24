import React, { Component } from 'react';
import { connect } from 'react-redux';
import Proptypes from "prop-types";
import { login } from '../../actions/userActions';
import { Link } from 'react-router-dom';
class Login extends Component {
    constructor() {
        super();
        this.state = {
            username: "",
            password: "",
            errors: {}
        }
        this.onChange = this.onChange.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
        this.loginAs = this.loginAs.bind(this);
    }

    onChange(e) {

        this.setState({ [e.target.name]: e.target.value, errors: {} });
    }
    onSubmit(e) {
        e.preventDefault();
        const loginRequest = {
            "username": this.state.username,
            "password": this.state.password
        }
        this.props.login(loginRequest, this.props.history);


    }
    loginAs(username, password) {
        this.setState({ username, password, errors: {} });
        this.props.login({ username, password }, this.props.history);
    }
    componentWillReceiveProps(nextProps) {
        if (nextProps.security.validToken) {
            this.props.history.push("/")
        }
        if (nextProps.errors) {
            this.setState({ errors: nextProps.errors });
        }
    }
    render() {
        const { errors } = this.state;
        return (
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-sm-9 col-md-7 col-lg-5 col-xl-4 fadeInDown">
                        <div className="card border-0 shadow-lg rounded-4">
                            <div className="card-body p-4 p-md-5">
                                <h2 className="fw-bold text-center mb-1">Log in</h2>
                                <p className="text-muted text-center mb-4">Welcome back to Ask More</p>

                                {(errors.username || errors.password) && (
                                    <div className="alert alert-danger" role="alert">
                                        {errors.username && <div>{errors.username}</div>}
                                        {errors.password && <div>{errors.password}</div>}
                                    </div>
                                )}
                                {errors.error && <div className="alert alert-danger" role="alert">{errors.error}</div>}

                                <form onSubmit={this.onSubmit}>
                                    <div className="form-floating mb-3">
                                        <input type="text" id="username" className="form-control" name="username" placeholder="Username" autoComplete="username"
                                               value={this.state.username} onChange={this.onChange} />
                                        <label htmlFor="username">Username</label>
                                    </div>
                                    <div className="form-floating mb-2">
                                        <input type="password" id="password" className="form-control" name="password" placeholder="Password" autoComplete="current-password"
                                               value={this.state.password} onChange={this.onChange} />
                                        <label htmlFor="password">Password</label>
                                    </div>
                                    <div className="text-end mb-4">
                                        <Link to="" className="small text-muted text-decoration-none">Forgot password?</Link>
                                    </div>
                                    <div className="d-grid gap-2">
                                        <button type="submit" className="btn btn-add btn-lg rounded-pill">Log in</button>
                                        <Link to="/" className="btn btn-link text-secondary text-decoration-none">Cancel</Link>
                                    </div>
                                </form>

                                <div className="text-center small mt-3">
                                    <span className="text-muted">Demo access:</span>
                                    <button type="button" className="btn btn-link btn-sm" onClick={() => this.loginAs("teacher", "admin")}>
                                        Log in as teacher
                                    </button>
                                    <button type="button" className="btn btn-link btn-sm" onClick={() => this.loginAs("admin", "admin")}>
                                        Log in as admin
                                    </button>
                                </div>

                                <hr />
                                <p className="text-center small mb-0">
                                    Don't have an account?{' '}
                                    <Link to="/register" className="fw-semibold text-decoration-none" style={{ color: 'var(--color-add)' }}>Sign up</Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
Login.propTypes = {
    errors: Proptypes.object.isRequired,
    security: Proptypes.object.isRequired,
    login: Proptypes.func.isRequired
}
const mapStateToProps = state => ({
    errors: state.errors,
    security: state.security
})
export default connect(mapStateToProps, { login })(Login);