import {useEffect, useState} from 'react'

const Meals = () => {
    const [meals,setMeals] = useState([]);
    useEffect(() =>{
        const fetchData = async () =>{
            try {
                const response = await  fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood");
                    const result = await response.json();
                    setMeals(result.meals);

            } catch (error) {
                console.error("Error",error);
            }
        }
        fetchData()
    },[])
  return (
    <div className='bg-gray-100 max-w-screen min-h-screen flex justify-center items-center p-3'>
        <div className='grid lg:grid-cols-4 md:grid-cols-3  sm-grid-cols-2 items-center m-2 gap-3'>

            {
                meals.length > 0? 
                (
                        meals.map((meal) =>(
                            <div key={meal.idMeal} className='bg-gray-200 lg:w-60 p-2 sm-w-full rounded  border border-black '>
                            <img src={meal.strMealThumb} alt={meal.strMeal}  className='w-full rounded' />
                            <p>{meal.strMeal}</p>
    
                        </div>
                        ))
                    
                ):
               <p>no meal available</p>
            }
        </div>
      
    </div>
  )
}

export default Meals
