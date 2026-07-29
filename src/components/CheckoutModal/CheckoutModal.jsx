const CheckoutModal = ({ isOpen, onClose, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[90%] max-w-md shadow-xl">
        <h2 className="text-xl font-bold mb-3">
          {title}
        </h2>

        <p className="text-[#575757] mb-6 whitespace-pre-line">
          {message}
        </p>

        <button
          onClick={onClose}
          className="w-full cursor-pointer bg-[#4E2FD2] text-white py-3 rounded-sm"
        >
          Ok
        </button>
      </div>
    </div>
  );
};

export default CheckoutModal;