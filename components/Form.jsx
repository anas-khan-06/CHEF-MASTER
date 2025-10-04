import React, {useState} from 'react'
import ClaudeRecipe from './ClaudeRecipe';
import IngredientsList from './IngredientsList';
export default function Form() {
const [ingredient, setingredient] = useState([])
const [recipeShown, setrecipeShown] = useState(false);
function handleSubmit(formData)

{
        
        let newIngredient = formData.get("ingredient");
            
        setingredient(previngredient=>[...previngredient,newIngredient])
        console.log(ingredient)
}
function handleRecipe(){
  setrecipeShown(!recipeShown);
}

  return (
<div 
      className='
      
      justify-center
      items-center
' >


 
<form 
      action={handleSubmit}
      
      className='
      justify-center
      items-center
      flex
      gap-4
      '>
<input 
      name='ingredient'
      type="text" 
      placeholder='eg. Murghi'
      className='
      bg-gray-200
      w-[250px]
      flex
      justify-center
      items-center
      '/>
<button
     
      className="
      px-6
      py-2 
      rounded-full 
      bg-gradient-to-r
      from-indigo-500 
      via-purple-500 to-pink-500 
      text-white 
      font-semibold 
      shadow-lg 
      shadow-indigo-500/30
      transition-all duration-300 ease-out
      hover:scale-105 
      hover:shadow-xl 
      hover:shadow-indigo-500/40
      active:scale-95 
      focus:outline-none 
      focus:ring-4 
      focus:ring-purple-300">
 +Add-Ingredient
</button>
</form>

  {ingredient.length > 0 &&<IngredientsList ingredient= {ingredient} handleRecipe={handleRecipe}/>}
{ recipeShown &&  <ClaudeRecipe/>}
</div>
  )
}
