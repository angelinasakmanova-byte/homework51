import './App.css'

const BallDisplay = ({ number }: { number: number }) => {
    return (
        <div className="ball">
            {number}
        </div>
    );
};

export default BallDisplay;
