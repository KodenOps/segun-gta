import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Form = () => {
	const [name, setname] = useState('');
	const [email, setemail] = useState('');
	const [message, setmessage] = useState('');
	const [subject, setsubject] = useState('');
	const [sending, setSending] = useState(false);
	const form = useRef();

	const sendEmail = (e) => {
		e.preventDefault();
		setSending(true);

		emailjs
			.sendForm('service_sqjdu8d', 'template_j6wvgko', form.current, '9ih2WuxJGqkctIegS')
			.then(
				(result) => {
					console.log(result.text);
					toast.success('Mail sent. The spice flows.', { theme: 'dark' });
				},
				(error) => {
					console.log(error.text);
					toast.error('The transmission failed. Try again.', { theme: 'dark' });
				}
			)
			.finally(() => setSending(false));

		setname('');
		setemail('');
		setmessage('');
		setsubject('');
	};

	return (
		<form action='post' ref={form} onSubmit={sendEmail} className='flex flex-col'>
			<div className='grid gap-x-4 sm:grid-cols-2'>
				<input
					type='text'
					name='user_name'
					placeholder='Your name'
					value={name}
					required
					autoComplete='off'
					onChange={(e) => setname(e.target.value)}
				/>
				<input
					type='email'
					name='user_email'
					placeholder='Email address'
					value={email}
					required
					autoComplete='off'
					onChange={(e) => setemail(e.target.value)}
				/>
			</div>

			<input
				type='text'
				name='subject'
				placeholder='Subject'
				value={subject}
				required
				autoComplete='off'
				onChange={(e) => setsubject(e.target.value)}
			/>

			<textarea
				name='user_message'
				id='message'
				value={message}
				cols='50'
				rows='6'
				placeholder='Enter message'
				required
				onChange={(e) => setmessage(e.target.value)}
			/>

			<button
				type='submit'
				disabled={sending}
				data-cursor='SEND'
				className='btn-sietch mt-2 w-full justify-center disabled:opacity-60'>
				{sending ? 'Sending…' : 'Send message'}
			</button>
		</form>
	);
};

export default Form;
