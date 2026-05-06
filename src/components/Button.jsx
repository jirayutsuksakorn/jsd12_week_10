export default function Button({
    onClick,
    children,
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="bg-blue-500 text-white w-full p-2 rounded"
        >
            {children}
        </button>
    );
}