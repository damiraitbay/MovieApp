import React, { createContext, createRef, useContext } from 'react';
function App1() {
  return (
   <GrandParent/>
  );
}
const ToyContext  = createContext()

function GrandParent(){
  const toy = 'Robot'

  return(
   <ToyContext.Provider value={toy}>
    <Parent/>
   </ToyContext.Provider>
  )
}
function Parent(){
  return(
   <Child/>
  )
}
function Child(){
const toy = useContext(ToyContext)
return(
  <div>
    
    <p>My toy is {toy}</p>
  </div>
)
}
export default App1;
