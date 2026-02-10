import './Logo.css';

interface LogoProps {
  className?: string;
}

const Logo = ({ className = '' }: LogoProps) => {
  return (
    <div className={`logo ${className}`.trim()}>
      <svg
        viewBox="0 0 300 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="ПродажOFF логотип"
      >
        <text
          x="150"
          y="50"
          fontSize="36"
          fontWeight="bold"
          fill="#dc2626"
          fontFamily="Arial, sans-serif"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          Продаж
          <tspan fill="#dc2626" fontSize="40">OFF</tspan>
        </text>
      </svg>
    </div>
  );
};

export default Logo;
