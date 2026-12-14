const VARIANTS = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
    dangerOutline: "text-red-700 hover:bg-red-50",
};

// type="button" by default, so buttons inside forms don't submit by accident
const Button = ({ variant = "secondary", type = "button", className = "", ...props }) => (
    <button
        type={type}
        className={`rounded px-3 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
        {...props}
    />
);

export default Button;
