import Card from "./card";

function Mobiles()
{
    return(
        <>
        <h1>Mobiles</h1>
        <div className="cont">
            <Card name="Pixel" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS09CWe9JWnYA32jF8rfogbyUYLb9Eh_4eT8xKBvHEadQ&s=10" price="60000"/>
            <Card name="iPhone" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG8zFZKSHbFqIexDkiUt-UKyvElk8JxJZ4S6WJMulGuw&s=10" price="149900"/>
            <Card name="Samsung" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyVVMjflANIBZLFK8XlT9KgPe_YdltHPeu_vjQvFq5vQ&s=10" price="107999"/>
        </div>
        </>
    )
}

export default Mobiles;