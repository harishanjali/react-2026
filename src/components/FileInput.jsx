const FileInput = ({
    label,
    accept,
    name,
    onChange
}) => {

    return (

        <div className="mb-4">

            <label className="form-label fw-semibold">
                {label}
            </label>

            <input
                type="file"
                className="form-control shadow-sm"
                accept={accept}
                name={name}
                onChange={onChange}
            />

        </div>

    );

};

export default FileInput;