import Card from "./card";

function Watches()
{
    return(
        <>
        <h1>Watches</h1>
        <div className="cont">
        <Card name="Casio" image="https://images.pexels.com/photos/9413426/pexels-photo-9413426.jpeg" price="1499"/>
        <Card name="Timex" image="https://images.pexels.com/photos/35887377/pexels-photo-35887377.jpeg" price="2890"/>
        <Card name="Sonata" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp5KpZ33-dcrHD0ZayGuTuRN58zPvboZjuujJUO-keYA&s=10" price="1599"/>
        </div>
        </>
    )
}

export default Watches;