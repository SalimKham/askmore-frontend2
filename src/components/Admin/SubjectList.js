import React, { Component } from 'react';
import { connect } from 'react-redux';

import { addSubject, deleteSubject, getFieldList, getSubjectList } from '../../actions/AdminAction';
import 'bootstrap-icons/font/bootstrap-icons.css';



class SubjectList extends Component {

    constructor() {
        super();
        this.state = {
            field: "",
            name: "",
            descr: "",
            showForm: false,
            errors: {}
        }
        this.onChange = this.onChange.bind(this);
        this.onSubmit = this.onSubmit.bind(this);

    }



    componentWillMount() {
        this.props.getFieldList();
        this.props.getSubjectList();

    }



    deleteSubject(id) {
        this.props.deleteSubject(id);

    }
    createSubjectList() {
        const list = this.props.user.subjectList;

        if (list.length === 0) {
            return (
                <tr>
                    <td colSpan="5" className="text-center text-muted py-5">
                        <i className="bi bi-journal-bookmark display-6 d-block mb-2"></i>
                        No subjects yet
                    </td>
                </tr>
            );
        }

        return list.map(subject => (
            <tr key={subject.id}>
                <td className="text-muted">{subject.id}</td>
                <td className="fw-semibold">{subject.name}</td>
                <td><span className="badge rounded-pill bg-light text-dark border">{subject.field?.name}</span></td>
                <td>{subject.description}</td>
                <td className="text-end">
                    <button type="button" className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={this.deleteSubject.bind(this, subject.id)}>
                        <i className="bi bi-trash me-1"></i>Delete
                    </button>
                </td>
            </tr>
        ));
    }

    createSelectField() {
        return this.props.user.fieldList.map(field => <option key={field.id} value={field.id}>{field.name}</option>);
    }

    createField() {
        const { errors } = this.state;
        return (
            <div className="bg-light rounded-3 p-3 mb-3">
                <h6 className="fw-bold mb-3">New subject</h6>
                {errors.error && <div className="alert alert-danger" role="alert">{errors.error}</div>}
                {errors.result && <div className="alert alert-success" role="alert">{errors.result}</div>}
                <form onSubmit={this.onSubmit}>
                    <div className="mb-3">
                        <select className="form-select" name="field" aria-label="Field" required value={this.state.field} onChange={this.onChange}>
                            <option value="" disabled>Choose a field</option>
                            {this.createSelectField()}
                        </select>
                    </div>
                    <div className="mb-3">
                        <input type="text" className="form-control" name="name" placeholder="Subject name" aria-label="Subject name" required minLength="3"
                               value={this.state.name} onChange={this.onChange} />
                        <div className="form-text">e.g. Spring Security</div>
                    </div>
                    <div className="mb-3">
                        <textarea className="form-control" name="descr" rows="3" placeholder="Description" aria-label="Description" required minLength="5"
                                  value={this.state.descr} onChange={this.onChange}></textarea>
                    </div>
                    <div className="d-flex justify-content-end gap-2">
                        <button type="button" className="btn btn-link text-secondary text-decoration-none" onClick={this.showForm.bind(this, false)}>Cancel</button>
                        <button type="submit" className="btn btn-add rounded-pill px-4">Save</button>
                    </div>
                </form>
            </div>
        )
    }

    componentWillReceiveProps(nextProps) {

        if (nextProps.errors) {
            if (nextProps.errors.result)
                this.setState({ errors: nextProps.errors, name: "", descr: "" });
            else
                this.setState({ errors: nextProps.errors });
        }
    }

    showForm(bool) {
        this.setState({ showForm: bool });
    }
    onSubmit(e) {
        e.preventDefault();
        const newSubject = {
            "name": this.state.name,
            "descr": this.state.descr
        }
        this.props.addSubject(this.state.field, newSubject);
    }
    onChange(e) {
        this.setState({ [e.target.name]: e.target.value })
    }
    render() {
        return (
            <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0">Subjects</h5>
                    {!this.state.showForm && (
                        <button type="button" className="btn btn-add rounded-pill px-3" onClick={this.showForm.bind(this, true)}>
                            <i className="bi bi-plus-lg me-2"></i>Add subject
                        </button>
                    )}
                </div>

                {this.state.showForm && this.createField()}

                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Field</th>
                            <th>Description</th>
                            <th className="text-end">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {this.createSubjectList()}
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }
}

const mapStateToProps = state => ({
    errors: state.errors,
    user: state.admin
});

export default connect(mapStateToProps, { addSubject, deleteSubject, getSubjectList, getFieldList })(SubjectList);