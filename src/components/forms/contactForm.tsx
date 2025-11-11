import React, { useState } from "react";

const ContactForm = () => {
	const [name, setName] = useState("");
	const [email, setMail] = useState("");
	const [idea, setIdea] = useState("");
	const [service, setService] = useState("");

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		const formData = new FormData();

		formData.append(import.meta.env.FORM_ENTRY_NAME, name);
		formData.append(import.meta.env.FORM_ENTRY_EMAIL, email);
		formData.append(import.meta.env.FORM_ENTRY_SERVICE, service);
		formData.append(import.meta.env.FORM_ENTRY_IDEA, idea);

		await fetch(import.meta.env.CONTACT_FORM_URI, {
			method: "POST",
			mode: "no-cors",
			body: formData,
		});

		alert("Message sent!");
	}

	return (
		<form className="flex flex-col gap-5 " onSubmit={handleSubmit}>
			<div className="flex flex-col">
				<label className="mb-1">
					Your Name: <span className="text-red-500">*</span>
				</label>
				<input
					className="p-3 rounded-md bg-white/10 text-white border border-gray-500 focus:outline-none focus:border-blue-500"
					type="text"
					value={name}
					onChange={(e) => setName(e.target.value)}
				/>
			</div>
			<div className="flex flex-col">
				<label className="mb-1">
					Your Email: <span className="text-red-500">*</span>
				</label>
				<input
					className="p-3 rounded-md bg-white/10 text-white border border-gray-500 focus:outline-none focus:border-blue-500"
					type="email"
					value={email}
					onChange={(e) => setMail(e.target.value)}
				/>
			</div>
			<div className="flex flex-col">
				<label className="mb-1">Service Needed:</label>
				<select
					value={service}
					onChange={(e) => setService(e.target.value)}
					className="p-3 rounded-md bg-white/10 border border-gray-500 focus:outline-none focus:border-blue-500"
				>
					<option className="text-black" value="" disabled={true}>
						Something's in mind?
					</option>
					<option className="text-black" value="WebDev">
						Web Dev
					</option>
					<option className="text-black" value="AppDev">
						App Dev
					</option>
					<option className="text-black" value="ExtensionDev">
						Extension Dev
					</option>
				</select>
			</div>
			<div className="flex flex-col">
				<label className="mb-1">Explain your idea:</label>
				<textarea
					className="p-3 rounded-md bg-white/10 border border-gray-500 focus:outline-none focus:border-blue-500"
					value={idea}
					onChange={(e) => setIdea(e.target.value)}
				/>
			</div>

			<button
				type="submit"
				className="p-3 rounded-md bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold transition hover:translate-y-1 hover:scale-105"
			>
				Send Message
			</button>
		</form>
	);
};

export default ContactForm;
