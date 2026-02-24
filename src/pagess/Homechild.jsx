function Homechild(props){
    let student={
        Name:"Sourabh",
        Sem:"6th",
        Branch:"CSE"
    }
    return(
        <div>
            <h1>This is Homechild</h1>
            <h1>{props.name}</h1>
            <h1>{student.Name}</h1>
            <h1>{student.Sem}</h1>
            <h1>{student.Branch}</h1>


        </div>
    );
}
export default Homechild;