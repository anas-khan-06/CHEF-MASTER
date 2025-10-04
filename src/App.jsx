import Navbar from '../components/Navbar'
import './App.css';

import Form from '../components/Form';

function App() {
  return (
<div className="flex justify-center mt-4">
      
  <div className="bg-white/70 backdrop-blur-sm w-[550px] min-h-[550px] rounded-2xl">
     
         <Navbar />
    <div className="p-2">
          
    </div>
          <Form/>
      
  </div>
        
</div>
  )
}

export default App
