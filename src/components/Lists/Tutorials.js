import React, { Component } from 'react'
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import { getSubjectList } from '../../actions/AdminAction';
import { getTotal, getAllTutorials } from '../../actions/TutorialAction'

class Tutorials extends Component {
    constructor() {
        super();
        this.state = {
            subject: '',
            currentPage: 1,
            range: 12
        }
        this.onChange = this.onChange.bind(this);
        this.createPagination = this.createPagination.bind(this)
    }

    componentWillMount() {
        this.props.getTotal();
        this.props.getSubjectList();
        this.props.getAllTutorials(this.state.subject, Number(this.props.match.params.page) - 1, this.state.range);
        this.setState({ currentPage: this.props.match.params.page })
    }

    createSelectSubject() {
        const list = this.props.tutorial.subjects || [];
        return list.map(subject => (
            <option key={subject.id} value={subject.id}>{subject.name}</option>
        ));
    }

    createPagination(maxPages) {
        let listItems = [];

        for (let page = 1; page <= maxPages; page++) {
            const active = String(this.state.currentPage) === String(page);

            listItems.push(
                <li key={page} className={`page-item ${active ? "active" : ""}`}>
                    <a
                        className={`page-link rounded-pill border-0 px-3 d-flex align-items-center justify-content-center ${
                            active ? "bg-success text-white" : "bg-light text-dark"
                        }`}
                        href={"/tutorials/" + page}
                    >
                        {page}
                    </a>
                </li>
            );
        }

        return listItems;
    }

    onChange(e) {
        this.setState({ [e.target.name]: e.target.value })
        this.props.getAllTutorials(e.target.value, Number(this.props.match.params.page) - 1, this.state.range);
    }

    showTutorials() {
        const list = this.props.tutorial.list?.length ? this.props.tutorial.list:  [];
        return list.map(tutorial => {
            const isPublic = tutorial.allowedGroupes === '';
            return (
                <div className="col" key={tutorial.id}>
                    <div className="card h-100 shadow-sm">
                        <div className="card-body d-flex flex-column">
                            <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                                <h5 className="card-title fs-6 fw-bold mb-0 text-break">
                                    <Link to={"/viewTutorial/" + tutorial.id} className="text-dark text-decoration-none">
                                        {tutorial.title}
                                    </Link>
                                </h5>
                                <span
                                    className={"badge rounded-pill " + (isPublic ? "" : "bg-warning text-dark")}
                                    style={isPublic ? { backgroundColor: '#13BE00' } : undefined}
                                >
                                    {isPublic ? "Public" : "Private"}
                                </span>
                            </div>

                            <div className="d-flex align-items-center mt-auto">
                                <Link to={"/profile/" + tutorial.teacher.id + "/1"} className="flex-shrink-0 me-2">
                                    <img
                                        className="rounded-circle"
                                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                                        alt={tutorial.teacher.username}
                                        src={tutorial.teacher.userInfo.photo + ".png"}
                                    />
                                </Link>
                                <div className="small text-break">
                                    <Link to={"/profile/" + tutorial.teacher.id} className="fw-bold text-decoration-none">
                                        @{tutorial.teacher.username}
                                    </Link>
                                    <div className="text-muted">{tutorial.createAt}</div>
                                </div>
                            </div>
                        </div>

                        <div className="card-footer bg-white d-flex justify-content-between small text-muted">
                            <span>{tutorial.nbrVisitor} views</span>
                            <span>{tutorial.nbrComment} comments</span>
                        </div>
                    </div>
                </div>
            );
        });
    }

    render() {
        const t = Number(this.props.tutorial.total)
        const numberOp = t / 4;
        const maxPages = t % 4 === 0 ? parseInt(numberOp) : parseInt(numberOp) + 1;

        return (
            <div className="container py-3">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3 className="bold font22 text-dark mb-0">Tutorials</h3>
                    <Link
                        to="/newTutorial"
                        className="btn btn-add btn-lg  px-5 shadow-sm"
                    >
                        <i className="bi bi-plus-lg"></i>
                        Add
                    </Link>
                </div>
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10 text-center">

                        <div className="d-flex justify-content-center mb-4">
                            <div className="input-group w-auto shadow-sm">
                                <label htmlFor="subject" className="input-group-text bg-white text-secondary fw-semibold">
                                    <i className="bi bi-funnel me-2"></i>
                                    Category
                                </label>
                                <select
                                    id="subject"
                                    name="subject"
                                    className="form-select"
                                    style={{ minWidth: '220px' }}
                                    value={this.state.subject}
                                    onChange={this.onChange}
                                >
                                    <option value="0">All categories</option>
                                    {this.createSelectSubject()}
                                </select>
                            </div>
                        </div>

                        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 justify-content-center">
                            {this.showTutorials()}
                        </div>

                        <nav aria-label="Tutorial pages" className="mt-5">
                            <ul className="pagination pagination-sm justify-content-center align-items-center gap-2 flex-wrap">

                                {this.state.currentPage !== '1' && (
                                    <li className="page-item">
                                        <a
                                            className="page-link rounded-pill border-0 bg-light text-dark px-3"
                                            href={"/tutorials/" + (Number(this.state.currentPage) - 1)}
                                        >
                                            &laquo; Previous
                                        </a>
                                    </li>
                                )}

                                {this.createPagination(maxPages)}

                                {this.state.currentPage !== '' + maxPages && (
                                    <li className="page-item">
                                        <a
                                            className="page-link rounded-pill border-0 bg-light text-dark px-3"
                                            href={"/tutorials/" + (Number(this.state.currentPage) + 1)}
                                        >
                                            Next &raquo;
                                        </a>
                                    </li>
                                )}

                            </ul>
                        </nav>

                    </div>
                </div>

            </div>
        )
    }
}

const mapStateToProps = state => ({
    tutorial: state.tutorial,
    user: state.security
});

export default connect(mapStateToProps, { getTotal, getSubjectList, getAllTutorials })(Tutorials);