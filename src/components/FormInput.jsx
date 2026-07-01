const FormInput = ({
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    name,
    icon
}) => {
    return (
        <div className="mb-4">
            <label className="form-label fw-semibold">
                {label}
            </label>

            <div className="input-group">

                {icon &&
                    <span className="input-group-text">
                        <i className={icon}></i>
                    </span>
                }

                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="form-control shadow-sm rounded-end"
                />

            </div>
        </div>
    );
};

export default FormInput;