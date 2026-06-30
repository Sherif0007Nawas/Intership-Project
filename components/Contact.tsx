"use client";

export default function Contact(){

return(

<section
id="contact"
className="py-24 bg-gray-100">

<div className="max-w-xl mx-auto">

<h2 className="text-4xl font-bold text-center">
Contact Us
</h2>

<form className="space-y-5 mt-12">

<input

placeholder="Name"

className="w-full p-4 rounded-xl border"

/>

<input

type="email"

placeholder="Email"

className="w-full p-4 rounded-xl border"

/>

<textarea

rows={5}

placeholder="Message"

className="w-full p-4 rounded-xl border"

/>

<button

className="bg-indigo-600 text-white px-8 py-4 rounded-xl w-full">

Send Message

</button>

</form>

</div>

</section>

);

}