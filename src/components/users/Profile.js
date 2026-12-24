/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { Component } from 'react'
import EditAccount from './EditAccount';
import PersonalDetails from './PersonalDetails';
import CropPhoto from "../utils/CropPhoto";
import { connect } from 'react-redux';
import { SERVER_URL } from '../../actions/types';
import { getProfile } from '../../actions/userActions'
import GroupeList from '../Lists/GroupeList';
import FieldList from '../Admin/FieldList';
import SubjectList from '../Admin/SubjectList';
import UserList from '../Admin/UserList'
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Profile.css';

class Profile extends Component {
    constructor(props) {
        super(props);
        this.state = {
            myProfile: false,
            selectedTab: 1,
            selectedSetting: 0,
            errors: {}
        }
    }
    setSelectedTab(tab) {

        this.setState({ selectedTab: tab })
    }
    setSelectedSetting(tab) {
        if (tab === this.state.selectedSetting)
            tab = 0;
        this.setState({ selectedSetting: tab })
    }
    componentWillMount() {

        if (this.props.match.params.id === this.props.user.user.id) {
            this.setState({ myProfile: true });
        }
        this.props.getProfile(this.props.match.params.id);

    }

    renderTab(tab, icon, label) {
        const active = this.state.selectedTab === tab;
        return (
            <li className="nav-item" key={tab}>
                <button type="button" className={"nav-link" + (active ? " active" : "")} onClick={() => this.setSelectedTab(tab)}>
                    <i className={"bi me-2 " + icon}></i>{label}
                </button>
            </li>
        );
    }

    renderPanel(tab, content) {
        return <div className={this.state.selectedTab === tab ? "" : "d-none"}>{content}</div>;
    }

    renderSetting(id, icon, title, content) {
        const open = this.state.selectedSetting === id;
        return (
            <div className="accordion-item">
                <h2 className="accordion-header">
                    <button type="button" className={"accordion-button" + (open ? "" : " collapsed")} aria-expanded={open} onClick={() => this.setSelectedSetting(id)}>
                        <i className={"bi me-2 " + icon}></i>{title}
                    </button>
                </h2>
                <div className={"accordion-collapse collapse" + (open ? " show" : "")}>
                    <div className="accordion-body">{content}</div>
                </div>
            </div>
        );
    }

    componentWillReceiveProps(nextProps) {

        if (nextProps.errors) {
            this.setState({ errors: nextProps.errors });
        }
    }

    render() {
        const { errors, myProfile } = this.state;
        if (!this.props.user.profile)
            return (
                <div className="container py-4">
                    {errors.error && <div className="alert alert-danger">{errors.error}</div>}
                </div>
            );

        const info = this.props.user.profile;
        const userInfo = info.userInfo;
        const image = userInfo.photo ? SERVER_URL + userInfo.photo.split(" ")[1] : "/images/no-avatar.th.png";
        const isAdmin = this.props.user.user.type === 1;
        const details = [
            ["bi-person", "First name", userInfo.firstName],
            ["bi-person-badge", "Last name", userInfo.lastName],
            ["bi-cake2", "Birthday", null],
            ["bi-gender-ambiguous", "Gender", userInfo.sex],
            ["bi-geo-alt", "Address", userInfo.address],
            ["bi-envelope", "Email", info.email]
        ];

        return (
            <div className="container profile-page py-4 mb-5">
                <div className="row g-4">
                    <aside className="col-lg-3">
                        <div className="card profile-card shadow-sm text-center">
                            <div className="card-body p-4">
                                <img alt={info.username} className="profile-photo rounded-circle mb-3" src={image} />
                                <h5 className="fw-bold mb-1">{info.username}</h5>
                                {info.type === 1 && <span className="badge bg-warning text-dark">Admin</span>}
                                <hr />
                                <p className="small text-muted text-uppercase mb-2">Curriculum vitae</p>
                                <button type="button" className="btn btn-outline-secondary btn-sm rounded-pill px-3" disabled>
                                    <i className="bi bi-download me-2"></i>Download
                                </button>
                            </div>
                        </div>
                    </aside>

                    <main className="col-lg-9">
                        <ul className="nav nav-pills profile-tabs gap-2 mb-3">
                            {this.renderTab(1, "bi-person-circle", "Profile")}
                            {myProfile && this.renderTab(2, "bi-gear", "My settings")}
                            {myProfile && this.renderTab(3, "bi-people", "Groups")}
                            {myProfile && isAdmin && this.renderTab(4, "bi-diagram-3", "Fields")}
                            {myProfile && isAdmin && this.renderTab(5, "bi-journal-bookmark", "Subjects")}
                            {myProfile && isAdmin && this.renderTab(6, "bi-person-lines-fill", "Users")}
                        </ul>

                        <div className="card profile-card shadow-sm">
                            <div className="card-body p-4">
                                {this.renderPanel(1,
                                    <div className="row g-3">
                                        {details.map(([icon, label, value]) => (
                                            <div className="col-md-6" key={label}>
                                                <div className="detail d-flex align-items-center gap-3 p-3">
                                                    <i className={"bi fs-4 " + icon}></i>
                                                    <div className="text-break">
                                                        <div className="small text-muted">{label}</div>
                                                        <div className="fw-semibold">{value || "Not set yet"}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {myProfile && this.renderPanel(2,
                                    <div className="accordion">
                                        {this.renderSetting(1, "bi-key", "Account", <EditAccount />)}
                                        {this.renderSetting(2, "bi-camera", "Edit picture", <CropPhoto />)}
                                        {this.renderSetting(3, "bi-card-text", "Personal information", <PersonalDetails />)}
                                    </div>
                                )}

                                {this.renderPanel(3, <GroupeList />)}
                                {isAdmin && this.renderPanel(4, <FieldList />)}
                                {isAdmin && this.renderPanel(5, <SubjectList />)}
                                {isAdmin && this.renderPanel(6, <UserList />)}
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        )
    }
}

const mapStateToProps = state => ({
    user: state.security,
    errors: state.errors
});

export default connect(mapStateToProps, { getProfile })(Profile);