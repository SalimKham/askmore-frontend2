import React, { Component } from 'react';
import { connect } from 'react-redux';


import {  LeaveGroupe, joindGroupe, changeGroupeState, deleteGroupe, addGroupe, getGroupeList } from '../../actions/groupeActions'

import GroupeStudentList from './GroupeStudentList';
import 'bootstrap-icons/font/bootstrap-icons.css';



class GroupeList extends Component {

    constructor(props) {
        super(props);

        this.state = {
            showStudent : false,
            studentsGroupe:0,
            name: "",
            showForm: false,
            errors: {}
        }
        this.onChange = this.onChange.bind(this);
        this.onSubmit = this.onSubmit.bind(this);

    }



    componentWillMount() {
        this.props.getGroupeList();


    }

    deleteGroupe(id) {
        this.props.deleteGroupe(id);

    }
    changeGroupeState(id, index, newState) {
        this.props.changeGroupeState(id, index, newState);
    }

    isAcceptedStudent(groupe) {
        const id_user = this.props.user.user.id;
        if (groupe.acceptedStudents) {
            if (groupe.acceptedStudents.indexOf(id_user) !== -1)
                return true;
        }
        return false;
    }
    leaveGroupe(id, idStudent) {
        this.props.LeaveGroupe(id, idStudent);
    }
    joinGroupe(id) {
        this.props.joindGroupe(id);
    }

    showStudents(id) {
        this.setState({showStudent : true , studentsGroupe:id});
    }





    renderButton(icon, label, variant, onClick, disabled = false) {
        return (
            <button type="button" className={"btn btn-sm rounded-pill px-3 btn-outline-" + variant} onClick={onClick} disabled={disabled}>
                <i className={"bi me-1 " + icon}></i>{label}
            </button>
        );
    }

    renderState(state) {
        if (state === 3) return <span className="badge rounded-pill bg-warning text-dark">Waiting for activation</span>;
        if (state === 1) return <span className="badge rounded-pill bg-success">Active</span>;
        return <span className="badge rounded-pill bg-danger">Blocked</span>;
    }

    renderActions(groupe, index) {
        const id_user = this.props.user.user.id;
        const { type } = this.props.user.user;
        const deleteButton = this.renderButton("bi-trash", "Delete", "danger", this.deleteGroupe.bind(this, groupe.id));

        if (type === 1) {
            return (
                <>
                    {(groupe.state === 1 || groupe.state === 3) && this.renderButton(
                        groupe.state === 3 ? "bi-play" : "bi-pause",
                        groupe.state === 3 ? "Activate" : "Deactivate",
                        "secondary",
                        this.changeGroupeState.bind(this, groupe.id, index, groupe.state === 1 ? 3 : 1)
                    )}
                    {deleteButton}
                </>
            );
        }

        if ("" + id_user === "" + groupe.owner) {
            return (
                <>
                    {this.renderButton("bi-people", "Users", "success", this.showStudents.bind(this, groupe.id))}
                    {(groupe.state === 1 || groupe.state === 2) && this.renderButton(
                        groupe.state === 2 ? "bi-play" : "bi-pause",
                        groupe.state === 2 ? "Activate" : "Deactivate",
                        "secondary",
                        undefined,
                        true
                    )}
                    {deleteButton}
                </>
            );
        }

        const notMember = groupe.users?.indexOf("" + id_user) === -1;
        const member = groupe.users?.indexOf("" + id_user) !== -1;
        const pending = member && groupe.acceptedUsers?.indexOf("" + id_user) === -1;

        return (
            <>
                {notMember && this.renderButton("bi-plus-lg", "Join", "success", this.joinGroupe.bind(this, groupe.id))}
                {pending && <span className="badge rounded-pill bg-light text-secondary border align-self-center">Awaiting approval</span>}
                {member && this.renderButton("bi-box-arrow-right", "Leave", "secondary", this.leaveGroupe.bind(this, groupe.id, id_user))}
            </>
        );
    }

    createGroupeList() {
        const list = this.props.groupe.list;

        if (list.length === 0) {
            return (
                <tr>
                    <td colSpan="5" className="text-center text-muted py-5">
                        <i className="bi bi-people display-6 d-block mb-2"></i>
                        No groups yet
                    </td>
                </tr>
            );
        }

        return list.map((groupe, index) => (
            <tr key={groupe.id}>
                <td className="text-muted">{groupe.id}</td>
                <td className="fw-semibold">{groupe.name}</td>
                <td>{groupe.nbr_users}</td>
                <td>{this.renderState(groupe.state)}</td>
                <td>
                    <div className="d-flex justify-content-end flex-wrap gap-2">
                        {this.renderActions(groupe, index)}
                    </div>
                </td>
            </tr>
        ));
    }

    createGroupeForm() {
        const { errors } = this.state;
        return (
            <div className="bg-light rounded-3 p-3 mb-3">
                <h6 className="fw-bold mb-3">New group</h6>
                {errors.error && <div className="alert alert-danger" role="alert">{errors.error}</div>}
                {errors.result && <div className="alert alert-success" role="alert">{errors.result}</div>}
                <form onSubmit={this.onSubmit} className="d-flex flex-wrap gap-2">
                    <input type="text" className="form-control flex-grow-1 w-auto" name="name" placeholder="Group name" aria-label="Group name" required
                           value={this.state.name}
                           onChange={this.onChange}
                    />
                    <button type="button" className="btn btn-link text-secondary text-decoration-none" onClick={this.showForm.bind(this, false)}>Cancel</button>
                    <button type="submit" className="btn btn-add rounded-pill px-4">Save</button>
                </form>
            </div>
        )
    }

    componentWillReceiveProps(nextProps) {

        if (nextProps.errors) {
            this.setState({ errors: nextProps.errors });
        }
    }

    showForm(bool) {
        this.setState({ showForm: bool });
    }
    onSubmit(e) {
        e.preventDefault();
        const newGroupe = {
            "name": this.state.name
        }
        this.props.addGroupe(newGroupe);
    }
    onChange(e) {
        this.setState({ [e.target.name]: e.target.value })
    }
    render() {
        const { type } = this.props.user.user;

        if (this.state.showStudent) {
            return (
                <div>
                    <button type="button" className="btn btn-sm btn-link text-secondary text-decoration-none px-0 mb-3" onClick={() => this.setState({ showStudent: false })}>
                        <i className="bi bi-arrow-left me-2"></i>Back to groups
                    </button>
                    <GroupeStudentList groupe_id={this.state.studentsGroupe} />
                </div>
            )
        }

        return (
            <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0">Groups</h5>
                    {type === 3 && !this.state.showForm && (
                        <button type="button" className="btn btn-add rounded-pill px-3" onClick={this.showForm.bind(this, true)}>
                            <i className="bi bi-plus-lg me-2"></i>Add group
                        </button>
                    )}
                </div>

                {this.state.showForm && this.createGroupeForm()}

                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Users</th>
                            <th>State</th>
                            <th className="text-end">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {this.createGroupeList()}
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }
}

const mapStateToProps = state => ({
    errors: state.errors,
    groupe: state.groupe,
    user: state.security
});

export default connect(mapStateToProps, {   LeaveGroupe, joindGroupe, changeGroupeState, deleteGroupe, addGroupe, getGroupeList })(GroupeList);
