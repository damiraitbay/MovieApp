import React from 'react';
import { useState } from 'react';
function App() {
return(
<GrandParent/>
)
}
function GrandParent(){
    const toy = 'Robot'
    return(
     <Parent  toy={toy}/>
    )
}


function Parent({toy}){
    return(
       <Child toy={toy}/>
    )
}
function Child({toy}){
    return(
      <div>
        <p>{toy}</p>
      </div>
    )
}
export default App;
