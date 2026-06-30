import React from 'react'; 


interface ButtonProps {
    border: string;
    color: string;
    children?: React.ReactNode;
    disabled?: boolean;
    height: string;
    onClick: () => void;
    radius: string;
    width: string;
}

const Button: React.FC<ButtonProps> = ({
    border,
    color,
    children,
    disabled = false,
    height,
    onClick,
    radius,
    width,
}) => {
    return (
        <button
            disabled={disabled}
            onClick={onClick}
            style={{
                backgroundColor: color,
                border,
                borderRadius: radius,
                height,
                width,
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.7 : 1,
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                fontFamily: "'Georgia', serif",
                color: '#5b3168',
            }}
            onMouseEnter={(e) => {
                if (!disabled) {
                    e.currentTarget.style.transform = 'scale(1.03)';
                    e.currentTarget.style.boxShadow = '0 6px 12px rgba(84, 37, 64, 0.96)';
                }
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            {children}
        </button>
    );
}

export default Button; 
