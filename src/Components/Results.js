const Results = ({onRestart,appScore}) => {
    return (
        <div className="result">
            <p className="exit">퀴즈 종료</p>
            <p className="score">최종 점수 : {appScore}</p>
            <button onClick={()=>{onRestart()}}>다시 시작</button>
        </div>
    );
};

export default Results;