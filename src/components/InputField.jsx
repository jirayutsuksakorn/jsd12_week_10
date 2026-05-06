export default function InputField({
    label,
    type,
    value,
    onChange,
    error,
}) {
    return (
        <div className="mb-4">

            <label className="block mb-1">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={onChange}
                className="border w-full p-2 rounded"
            />

            <p className="text-red-500 text-sm">
                {error}
            </p>

        </div>
    );
}