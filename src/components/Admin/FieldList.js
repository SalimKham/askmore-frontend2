import React, { Component } from 'react';
import { connect } from 'react-redux';

import { archiveField, addField, deleteField, getFieldList } from '../../actions/AdminAction';
import 'bootstrap-icons/font/bootstrap-icons.css';



class FieldList extends Component {

    constructor() {
        super();
        this.state = {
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

    }



    deleteField(id) {
        this.props.deleteField(id);

    }
    archiveToggle(id, index) {
        this.props.archiveField(id, index);
    }


    createFieldList() {
        const list = this.props.user.fieldList;

        if (list.length === 0) {
            return (
                <tr>
                    <td colSpan="4" className="text-center text-muted py-5">
                        <i className="bi bi-diagram-3 display-6 d-block mb-2"></i>
                        No fields yet
                    </td>
                </tr>
            );
        }

        return list.map((field, index) => (
            <tr key={field.id}>
                <td className="text-muted">{field.id}</td>
                <td className="fw-semibold">
                    {field.name}
                    {field.is_arrchived && <span className="badge rounded-pill bg-secondary ms-2">Archived</span>}
                </td>
                <td>{field.descr}</td>
                <td>
                    <div className="d-flex justify-content-end flex-wrap gap-2">
                        <button type="button" className="btn btn-sm btn-outline-secondary rounded-pill px-3" onClick={this.archiveToggle.bind(this, field.id, index)}>
                            <i className={"bi me-1 " + (field.is_arrchived ? "bi-arrow-counterclockwise" : "bi-archive")}></i>
                            {field.is_arrchived ? "Recover" : "Archive"}
                        </button>
                        <button type="button" className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={this.deleteField.bind(this, field.id)}>
                            <i className="bi bi-trash me-1"></i>Delete
                        </button>
                    </div>
                </td>
            </tr>
        ));
    }

    createField() {
        const { errors } = this.state;
        return (
            <div className="bg-light rounded-3 p-3 mb-3">
                <h6 className="fw-bold mb-3">New field</h6>
                {errors.error && <div className="alert alert-danger" role="alert">{errors.error}</div>}
                {errors.result && <div className="alert alert-success" role="alert">{errors.result}</div>}
                <form onSubmit={this.onSubmit}>
                    <div className="mb-3">
                        <input type="text" className="form-control" name="name" placeholder="Field name" aria-label="Field name" required minLength="3"
                               value={this.state.name} onChange={this.onChange} />
                        <div className="form-text">e.g. Programming Languages</div>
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
        const newField = {
            "name": this.state.name,
            "descr": this.state.descr
        }
        this.props.addField(newField);

    }
    onChange(e) {
        this.setState({ [e.target.name]: e.target.value })
    }
    render() {
        return (
            <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0">Study fields</h5>
                    {!this.state.showForm && (
                        <button type="button" className="btn btn-add rounded-pill px-3" onClick={this.showForm.bind(this, true)}>
                            <i className="bi bi-plus-lg me-2"></i>Add field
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
                            <th>Description</th>
                            <th className="text-end">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {this.createFieldList()}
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

export default connect(mapStateToProps, { addField, deleteField, archiveField, getFieldList })(FieldList);