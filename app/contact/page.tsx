export default function Contact(){return (<div className='prose prose-slate dark:prose-invert max-w-none'>
<h1>Contact</h1><form className="card not-prose" method="POST" action="https://formspree.io/f/your-form-id">
<label className="block text-sm">Name<br/><input name="name" required className="w-full border rounded-xl px-3 py-2 bg-white dark:bg-slate-900"/></label><br/>
<label className="block text-sm">Email<br/><input type="email" name="email" required className="w-full border rounded-xl px-3 py-2 bg-white dark:bg-slate-900"/></label><br/>
<label className="block text-sm">Message<br/><textarea name="message" rows={6} required className="w-full border rounded-xl px-3 py-2 bg-white dark:bg-slate-900"/></label><br/>
<button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Send</button></form></div>)}
