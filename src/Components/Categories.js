const Categories = ({categories, onSelect}) => {
    return(
        <div className="category">
            <h1>알쏭달쏭 QUIZ! <br></br> 퀴즈를 선택해주세요</h1>
            <div className="category-wrap">
                {
                    categories.map((item, idx) => {
                        return(
                            <button key={idx} className="category-button" onClick={()=>{onSelect(item)}}> {item}</button>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default Categories;
