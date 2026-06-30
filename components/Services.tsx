import { services } from "../data/services";

export default function Services(){

return(

<section
id="services"
className="py-24 bg-gray-100">

<div className="max-w-7xl mx-auto">

<h2 className="text-4xl font-bold text-center">
Services
</h2>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

{services.map((item,index)=>{

const Icon=item.icon;

return(

<div
key={index}
className="bg-white rounded-3xl p-8 shadow hover:-translate-y-3 transition">

<Icon size={40}/>

<h3 className="mt-5 font-bold text-xl">
{item.title}
</h3>

<p className="mt-3 text-gray-600">
{item.desc}
</p>

</div>

);

})}

</div>

</div>

</section>

);

}

