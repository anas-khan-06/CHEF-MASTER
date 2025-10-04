import React from 'react'

export default function IngredientsList(props) {
  const listArray = props.ingredient.map((ingredient,index)=>(
<li 
        key=
        {index}
> 
        {ingredient}

</li>
))
  return (
    <div>
      <section className="mt-3 w-full max-w-xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2">
          Hands-On Ingredients
        </h2>
        <ul className="list-disc list-inside space-y-2
               columns-2 sm:columns-2       
               [column-fill:_balance]          
               max-h-[300px] overflow-y-auto"  >{listArray}</ul>
</section>

{  props.ingredient.length>5 &&    <section 
  className="
            flex 
            justify-between 
            items-center
            w-full 
            max-w-xl
            md-2 
            bg-white 
            rounded-2xl
            p-2
            shadow-md 
            h-22
  ">
  <div>
  <h4 className="
          text-xl 
          font-semibold 
          text-gray-800 ">
  Ready For Recipe

  </h4>
    <p 
  className="
    text-gray-600 
    mt-1">
    Generate a recipe from your list of ingredients
    </p>
  </div>


  <button
  onClick={props.handleRecipe}
  className="
        px-5 
        py-2 
        rounded-xl 
        bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
        text-white 
        font-semibold 
        shadow-md 
        shadow-indigo-500/30
                      
        transition-transform 
        duration-300 
        ease-out
                      
        hover:scale-105 
        hover:shadow-lg
        hover:shadow-indigo-500/40
                      
        active:scale-95 
        focus:outline-none 
        focus:ring-4 
        focus:ring-purple-300"
        >
          Get
  </button>
    </section> }
 
    </div>
  )
}
