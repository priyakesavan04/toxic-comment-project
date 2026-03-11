import { useState } from "react"
import "./SafeRewrite.css"

export default function SafeRewrite(){

const [text,setText] = useState("")
const [language,setLanguage] = useState("English")
const [rewrite,setRewrite] = useState("")

const rewriteComment = async () => {

if(!text.trim()) return

const response = await fetch("http://127.0.0.1:8000/rewrite",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
text:text,
language:language
})
})

const data = await response.json()

setRewrite(data.rewritten)

}

return(

<div className="rewrite-page">

<div className="rewrite-card">

<h1>Safe Rewrite</h1>

<p>Convert toxic comment into safe message</p>

<div className="lang-tabs">

{["English","Hindi","Malayalam","Mixed"].map((l)=>(
<button
key={l}
onClick={()=>setLanguage(l)}
className={language===l?"active":""}
>
{l}
</button>
))}

</div>

<textarea
value={text}
onChange={(e)=>setText(e.target.value)}
placeholder="Type your comment..."
/>

<button onClick={rewriteComment}>
Rewrite Comment
</button>

{rewrite && (

<div className="rewrite-result">

<h3>Rewritten Comment</h3>

<p>{rewrite}</p>

</div>

)}

</div>

</div>

)

}