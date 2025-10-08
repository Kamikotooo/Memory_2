import "./Grid.css"
import Card from  "../Card/Card.jsx"

export default function Grid(){
    return(
        <div className="container">
            
            <Card src ="/1.jpg" alt = "1 супер кот"/>
            <Card src ="/2.jpg" alt = "2 супер кот"/>
            <Card src ="/3.jpg" alt = "3 супер кот"/>
            <Card src ="/4.jpg" alt = "4 супер кот"/>
            <Card src ="/5.jpg" alt = "5 супер кот"/>
            <Card src ="/6.jpg" alt = "6 супер кот"/>

        </div>
    )
}