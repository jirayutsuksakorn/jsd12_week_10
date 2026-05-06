export default function Alert({ message, onClose }) {
    if (!message) return null;

    return (
        <div
            className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
            onClick={onClose}
        >
            <div
                className="bg-white p-6 rounded-xl shadow-lg w-80 text-center"
                onClick={(e) => e.stopPropagation()}
            >
                <p className="text-red-500 mb-4 font-medium">
                    {message}
                </p>

                <button
                    onClick={onClose}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                >
                    OK
                </button>
            </div>
        </div>
    );
}