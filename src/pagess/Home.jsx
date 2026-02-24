import Homechild from "./Homechild"
import Homechild1 from "./Homechild1";
function Home() {
  let Children=["Sourabh","Sachin","Satyam","Ritik","Manish"]
    return (
      <div>
        <h1>This is Home page</h1>
       <Homechild name="Sourabh"/>
       <Homechild1 students={Children}/>
      </div>
    );
  }
  
  export default Home;