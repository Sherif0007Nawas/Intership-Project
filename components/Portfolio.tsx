import Image from "next/image";

const projects=[

{
title:"Finance Dashboard",
image:"/images/project1.png"
},

{
title:"Coffee Website",
image:"/images/project2.png"
},

{
title:"Travel App",
image:"/images/project3.png"
},

{
title:"Furniture Store",
image:"/images/project4.png"
},


];

export default function Portfolio(){

return(

<section id="portfolio" className="py-24">

<div className="max-w-7xl mx-auto">

<h2 className="text-4xl font-bold text-center">
Portfolio
</h2>

<div className="grid md:grid-cols-2 gap-8 mt-16">

{projects.map((item,index)=>(

<div
key={index}
className="rounded-3xl overflow-hidden shadow-lg hover:scale-105 transition">

<Image

src={item.image}

width={600}

height={400}

alt={item.title}

/>

<div className="p-5">

<h3 className="font-bold text-xl">

{item.title}

</h3>

</div>

</div>

))}

</div>

</div>

</section>

);

}