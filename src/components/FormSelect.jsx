const FormSelect = ({
    label,
    options = [],
    value,
    onChange,
    name
}) => {

    return (
        <div className="mb-4">

            <label className="form-label fw-semibold">
                {label}
            </label>

            <select
                className="form-select shadow-sm"
                value={value}
                name={name}
                onChange={onChange}
            >

                <option value="">
                    Select {label}
                </option>

                {
                    options.map((item) => (
                        <option
                            key={item.id}
                            value={item.id}
                        >
                            {item.name}
                        </option>
                    ))
                }

            </select>

        </div>
    );
};

export default FormSelect;