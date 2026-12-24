/* eslint-disable react/no-direct-mutation-state */
import React, { Component } from 'react';
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { connect } from 'react-redux';
import { uploadPicture } from '../../actions/profileActions';
import ReactFileReader from 'react-file-reader';
import 'bootstrap-icons/font/bootstrap-icons.css';

const initialCrop = { x: 130, y: 50, width: 50, height: 50 };

class CropPhoto extends Component {
    constructor() {
        super();
        this.state = {
            crop: initialCrop,
            readerKey: 0,
            data: {},
            errors:{},
            file: "",
            display_width: 0,
            display_height: 0


        }
        this.onChange = this.onChange.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
    }
    onSubmit(e) {
        e.preventDefault();
        const { crop } = this.state;
        const cropString = crop.x + ":" + crop.y + ":" + crop.width + ":" + crop.height + ":" + this.state.display_width + ":" + this.state.display_height;

        this.props.uploadPicture(this.props.user.profile.userInfo.id_Info, this.state.file, cropString)
    }
    onChange = (crop) => {
        this.setState({ crop });
    }
    getFiles(files) {
        this.setState({ data: files.base64, file: files.fileList[0] })


    }

    onReset = () => {
        // A new key remounts the file picker, so the same file can be chosen again
        this.setState(prev => ({ crop: initialCrop, data: {}, file: "", readerKey: prev.readerKey + 1 }));
    }

    onImageLoaded(image) {
        this.state.display_width = image.width;
        this.state.display_height = image.height;

    }
    componentWillReceiveProps(nextProps) {

        if (nextProps.errors) {
            this.setState({ errors: nextProps.errors });
        }
    }

    render() {
        const { errors, file } = this.state;
        return (
            <div className="fadeInDown">
                {errors.error && <div className="alert alert-danger" role="alert">{errors.error}</div>}
                {errors.result && <div className="alert alert-success" role="alert">{errors.result}</div>}

                <form onSubmit={this.onSubmit} className="text-center">
                    <h5 className="fw-bold mb-1">Edit your profile picture</h5>
                    <p className="text-muted small mb-3">Choose a PNG or JPG image, then drag to crop it.</p>

                    <div className="border border-2 rounded-3 bg-light p-3 mb-3" style={{ borderStyle: 'dashed' }}>
                        {file ? (
                            <ReactCrop id="crop-space" onImageLoaded={this.onImageLoaded.bind(this)} src={this.state.data} crop={this.state.crop} onChange={this.onChange} />
                        ) : (
                            <div className="py-5 text-muted">
                                <i className="bi bi-image display-4 d-block mb-2"></i>
                                No image selected
                            </div>
                        )}
                    </div>

                    <div className="d-flex flex-wrap justify-content-between gap-2">
                        <ReactFileReader key={this.state.readerKey} fileTypes={[".png", ".jpg"]} base64={true} multipleFiles={false} handleFiles={this.getFiles.bind(this)}>
                            <button type="button" className="btn btn-outline-secondary rounded-pill px-4">
                                <i className="bi bi-upload me-2"></i>Choose image
                            </button>
                        </ReactFileReader>

                        <div className="d-flex gap-2">
                            <button type="button" className="btn btn-link text-secondary text-decoration-none" onClick={this.onReset} disabled={!file}>
                                Reset
                            </button>
                            <button type="submit" className="btn btn-add rounded-pill px-4 shadow-sm" disabled={!file}>
                                <i className="bi bi-check-lg me-2"></i>Save
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        )
    }
}
const mapStateToProps = state => ({
    user: state.security,
    errors:state.errors
})
export default connect(mapStateToProps, { uploadPicture })(CropPhoto);