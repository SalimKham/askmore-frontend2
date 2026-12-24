import React, { Component } from 'react';
import { connect } from 'react-redux';
import { getUserList } from '../../actions/userActions';

import {deleteUser , blockUnBlockUser ,activateUser } from '../../actions/AdminAction';
import {lastVisitInMinutes}  from '../../components/utils/Time'
import { SERVER_URL } from '../../actions/types';
import 'bootstrap-icons/font/bootstrap-icons.css';

const avatarUrl = photo => {
    if (!photo) return "/images/no-avatar.th.png";
    const first = photo.split(" ")[0];
    return first.startsWith("http") ? first : SERVER_URL + first;
};


class UserList extends Component {

    constructor(){
        super();
        this.state = {
            changed:false
        }
    }

    componentWillMount() {
        this.props.getUserList();

    }
    getUserState(state) {
        const states = {
            1: ["Active", "bg-success"],
            2: ["Online", "bg-success"],
            3: ["Blocked", "bg-danger"],
            4: ["Waiting for activation", "bg-warning text-dark"],
            5: ["Waiting for confirmation", "bg-secondary"]
        };
        if (!states[state]) return null;
        const [label, color] = states[state];
        return <span className={"badge rounded-pill " + color}>{label}</span>;
    }

    deleteUser(id){
        this.props.deleteUser(id);

    }
    blockUnblock(id , index ){
        this.props.blockUnBlockUser(id , index);
        this.forceUpdate();
    }

    activateUser(id , index){
        this.props.activateUser(id,index);
    }
    createUserList() {
        const list = this.props.user.userList;

        if (list.length === 0) {
            return (
                <tr>
                    <td colSpan="6" className="text-center text-muted py-5">
                        <i className="bi bi-person-lines-fill display-6 d-block mb-2"></i>
                        No users found
                    </td>
                </tr>
            );
        }

        return list.map((user, index) => (
            <tr key={user[0]}>
                <td>
                    <a href={"/profile/" + user[0] + "/1"} className="d-flex align-items-center gap-2 text-decoration-none text-dark">
                        <img alt="" className="rounded-circle" width="40" height="40" style={{ objectFit: 'cover' }} src={avatarUrl(user[5])} />
                        <span className="fw-semibold">{user[1]}</span>
                    </a>
                </td>
                <td className="text-muted">{user[0]}</td>
                <td className="text-muted">{lastVisitInMinutes(user[7]) + " min ago"}</td>
                <td>{this.getUserState(user[3])}</td>
                <td>
                    <div className="d-flex justify-content-end flex-wrap gap-2">
                        {user[3] === 4 && (
                            <button type="button" className="btn btn-sm btn-outline-success rounded-pill px-3" onClick={this.activateUser.bind(this, user[0], index)}>
                                <i className="bi bi-check-lg me-1"></i>Activate
                            </button>
                        )}
                        {user[3] !== 5 && user[3] !== 4 && (
                            <button type="button" className="btn btn-sm btn-outline-secondary rounded-pill px-3" onClick={this.blockUnblock.bind(this, user[0], index)}>
                                <i className={"bi me-1 " + (user[3] === 3 ? "bi-unlock" : "bi-slash-circle")}></i>
                                {user[3] === 3 ? "Unblock" : "Block"}
                            </button>
                        )}
                        <button type="button" className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={this.deleteUser.bind(this, user[0])}>
                            <i className="bi bi-trash me-1"></i>Delete
                        </button>
                    </div>
                </td>
            </tr>
        ));
    }

    render() {
        return (
            <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0">Users</h5>
                </div>

                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                        <tr>
                            <th>User</th>
                            <th>ID</th>
                            <th>Last visit</th>
                            <th>State</th>
                            <th className="text-end">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {this.createUserList()}
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }
}

const mapStateToProps = state => ({
    user: state.admin
});

export default connect(mapStateToProps, {deleteUser,blockUnBlockUser,activateUser,getUserList })(UserList);
