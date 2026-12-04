<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { socialLinks } from '$lib/data';
	import { transitionTo } from '$lib/pageTransition.svelte';

	let cameFromProjects = $state(false);
	let backHref = $state('/projects');

	afterNavigate(({ from }) => {
		if (from?.url.pathname.startsWith('/projects')) {
			cameFromProjects = true;
			backHref = from.url.pathname + from.url.search;
		}
	});

	const email = 'muhammadawamali@gmail.com';
	const whatsapp = 'https://wa.me/6282123473652';
	const directLinks = socialLinks.filter(
		(link) => link.name === 'LinkedIn' || link.name === 'GitHub'
	);

	let name = $state('');
	let emailValue = $state('');
	let phone = $state('');
	let message = $state('');
	let nameError = $state('');
	let emailError = $state('');
	let messageError = $state('');
	let isSubmitting = $state(false);
	let isSuccess = $state(false);

	// Keep the name field to letters and spaces as the visitor types.
	function handleNameInput(e: Event) {
		const target = e.target as HTMLInputElement;
		name = target.value.replace(/[^a-zA-Z\s]/g, '');
		if (name.trim()) nameError = '';
	}

	function handleEmailInput(e: Event) {
		const target = e.target as HTMLInputElement;
		emailValue = target.value;
		emailError =
			emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)
				? 'Please enter a valid email address.'
				: '';
	}

	function sanitizeInput(str: string): string {
		const noHtml = str.replace(/<[^>]*>/g, '');
		return noHtml.replace(/[\r\n]/g, '').trim();
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();

		nameError = name.trim() ? '' : 'Please enter your name.';
		emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)
			? ''
			: 'Please enter a valid email address.';
		messageError = message.trim() ? '' : 'Please write a short message.';

		if (nameError || emailError || messageError) return;

		isSubmitting = true;

		const cleanName = sanitizeInput(name);
		const cleanEmail = sanitizeInput(emailValue);
		const cleanPhone = sanitizeInput(phone);
		const cleanMessage = message.replace(/<[^>]*>/g, '').trim();

		const mailtoSubject = encodeURIComponent(`Inquiry from ${cleanName}`);
		const mailtoBody = encodeURIComponent(
			`Hi Dawam,\n\n${cleanMessage}\n\nBest regards,\n${cleanName}\nEmail: ${cleanEmail}${
				cleanPhone ? `\nPhone: ${cleanPhone}` : ''
			}`
		);

		setTimeout(() => {
			isSubmitting = false;
			isSuccess = true;
			window.location.href = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;
		}, 600);
	}
</script>

<svelte:head>
	<title>Contact — Dawam Amali</title>
	<meta
		name="description"
		content="Tell Dawam what you're building. Full-stack developer and cloud engineer based in Sleman, Yogyakarta, Indonesia."
	/>
</svelte:head>

<main class="contact">
	<div class="stage">
		<div class="band" aria-hidden="true"></div>

		<div class="container">
			<header class="intro">
				<a
					class="back-link"
					href={backHref}
					onclick={(e) => transitionTo(backHref, e)}
				>
					<span class="back-arrow" aria-hidden="true">←</span>
					<span>Back to projects</span>
				</a>
				<h1 class="intro-title">Good to meet you.</h1>
				<p class="intro-lede">
					A short brief is enough. I read every message and reply by email.
				</p>
			</header>

			<form class="brief" onsubmit={handleSubmit} novalidate>
				<div class="field">
					<label for="name" class="field-label">Your name</label>
					<input
						type="text"
						id="name"
						bind:value={name}
						oninput={handleNameInput}
						autocomplete="name"
						required
						class="field-input"
						class:has-error={nameError}
						aria-invalid={nameError ? 'true' : undefined}
						aria-describedby={nameError ? 'name-error' : undefined}
					/>
					{#if nameError}
						<span id="name-error" class="field-error">{nameError}</span>
					{/if}
				</div>

				<div class="field">
					<label for="email" class="field-label">Your email</label>
					<input
						type="email"
						id="email"
						bind:value={emailValue}
						oninput={handleEmailInput}
						autocomplete="email"
						required
						class="field-input"
						class:has-error={emailError}
						aria-invalid={emailError ? 'true' : undefined}
						aria-describedby={emailError ? 'email-error' : undefined}
					/>
					{#if emailError}
						<span id="email-error" class="field-error">{emailError}</span>
					{/if}
				</div>

				<div class="field">
					<label for="phone" class="field-label"
						>Phone <span class="optional">(optional)</span></label
					>
					<input
						type="tel"
						id="phone"
						bind:value={phone}
						autocomplete="tel"
						class="field-input"
					/>
				</div>

				<h2 class="question">What are you building?</h2>

				<div class="field field--message">
					<label for="message" class="field-label">Your message</label>
					<textarea
						id="message"
						bind:value={message}
						oninput={() => (messageError = '')}
						rows="2"
						required
						class="field-input field-textarea"
						class:has-error={messageError}
						aria-invalid={messageError ? 'true' : undefined}
						aria-describedby={messageError ? 'message-error' : undefined}
					></textarea>
					{#if messageError}
						<span id="message-error" class="field-error">{messageError}</span>
					{/if}
				</div>

				<div class="submit-wrap">
					<button type="submit" class="send" disabled={isSubmitting}>
						{#if isSubmitting}
							Opening your mail app…
						{:else if isSuccess}
							Email draft ready
						{:else}
							Send brief
						{/if}
					</button>
				</div>
			</form>

			<aside class="direct" aria-label="Direct contact">
				<ul class="direct-list">
					<li>
						<a
							class="direct-link"
							href={whatsapp}
							target="_blank"
							rel="noopener noreferrer"
						>
							<span>WhatsApp</span>
							<span class="direct-arrow" aria-hidden="true">↗</span>
						</a>
					</li>
					<li>
						<a class="direct-link" href="mailto:{email}">
							<span>Mail</span>
							<span class="direct-arrow" aria-hidden="true">↗</span>
						</a>
					</li>
					{#each directLinks as link}
						<li>
							<a
								class="direct-link"
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
							>
								<span>{link.name}</span>
								<span class="direct-arrow" aria-hidden="true">↗</span>
							</a>
						</li>
					{/each}
				</ul>
			</aside>
		</div>
	</div>
</main>

<style>
	.contact {
		position: relative;
		z-index: 1;
	}

	.stage {
		position: relative;
		min-height: 100vh;
		min-height: 100svh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 5.5rem 1.5rem 3rem;
		overflow: clip;
	}

	/* Central light band, like a sheet laid over the shader. */
	.band {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 50%;
		width: min(46.25vw, 720px);
		transform: translateX(-50%);
		background: var(--bg-card);
		border-left: 1px solid var(--border-light);
		border-right: 1px solid var(--border-light);
		z-index: 0;
	}

	.container {
		position: relative;
		z-index: 1;
		width: min(440px, 100%);
	}

	.intro {
		text-align: center;
		margin-bottom: 2.25rem;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		margin-bottom: 0.9rem;
		padding: 0.25rem 0.5rem;
		font-size: 0.78rem;
		font-weight: 500;
		letter-spacing: 0.04em;
		color: var(--text-muted);
		text-decoration: none;
		border-radius: 9999px;
		transition: color 0.2s ease;
	}

	.back-arrow {
		transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.back-link:hover,
	.back-link:focus-visible {
		color: var(--blue-700);
	}

	.back-link:hover .back-arrow,
	.back-link:focus-visible .back-arrow {
		transform: translateX(-3px);
	}

	.back-link:focus-visible {
		outline: 2px solid var(--blue-500);
		outline-offset: 2px;
	}

	:global(html.dark) .back-link:hover,
	:global(html.dark) .back-link:focus-visible {
		color: var(--blue-400);
	}

	.intro-title {
		margin: 0 0 0.75rem;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2.1rem, 3.4vw, 2.65rem);
		line-height: 1.05;
		letter-spacing: -0.02em;
		color: var(--text);
	}

	.intro-lede {
		margin: 0 auto;
		max-width: 36ch;
		font-size: 0.92rem;
		line-height: 1.6;
		color: var(--text-muted);
	}

	.brief {
		display: flex;
		flex-direction: column;
	}

	.field {
		display: flex;
		flex-direction: column;
		margin-bottom: 1.35rem;
	}

	.field-label {
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.optional {
		font-weight: 400;
		letter-spacing: 0.04em;
		text-transform: none;
		opacity: 0.8;
	}

	.field-input {
		width: 100%;
		font-family: inherit;
		font-size: 1.05rem;
		line-height: 1.4;
		color: var(--text);
		background: transparent;
		border: none;
		border-bottom: 1px solid var(--text-muted);
		border-radius: 0;
		padding: 0.55rem 0 0.6rem;
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease;
	}

	.field-input:focus {
		outline: none;
		border-bottom-color: var(--blue-700);
		box-shadow: 0 1px 0 0 var(--blue-700);
	}

	:global(html.dark) .field-input:focus {
		border-bottom-color: var(--blue-400);
		box-shadow: 0 1px 0 0 var(--blue-400);
	}

	.field-input.has-error {
		border-bottom-color: #ef4444;
		box-shadow: 0 1px 0 0 #ef4444;
	}

	.field-error {
		margin-top: 0.35rem;
		font-size: 0.72rem;
		font-weight: 500;
		color: #ef4444;
	}

	.field-textarea {
		resize: vertical;
		min-height: 2.75rem;
		max-height: 9rem;
	}

	.question {
		margin: 0.6rem 0 1.25rem;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(1.5rem, 2.4vw, 1.9rem);
		line-height: 1.15;
		letter-spacing: -0.015em;
		text-align: center;
		color: var(--text);
	}

	.field--message {
		margin-bottom: 1rem;
	}

	/* Send: dark block with the offset stacked-paper shadow. */
	.submit-wrap {
		display: flex;
		justify-content: center;
		margin-top: 0.5rem;
	}

	.send {
		position: relative;
		z-index: 1;
		min-width: 200px;
		min-height: 44px;
		padding: 0.75rem 1.5rem;
		font-family: inherit;
		font-size: 0.82rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--bg-card);
		background: var(--text);
		border: none;
		border-radius: 0;
		cursor: pointer;
		transition:
			background 0.2s ease,
			transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.send::before,
	.send::after {
		content: '';
		position: absolute;
		background: var(--text);
		z-index: -1;
		transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.send::before {
		inset: 0 0 12px;
		transform: translateX(-8px);
	}

	.send::after {
		inset: 12px 0 0;
		transform: translateX(8px);
	}

	.send:hover:not(:disabled) {
		background: var(--blue-700);
		transform: translateY(-1px);
	}

	:global(html.dark) .send:hover:not(:disabled) {
		color: #ffffff;
	}

	.send:hover:not(:disabled)::before {
		transform: translateX(-10px);
	}

	.send:hover:not(:disabled)::after {
		transform: translateX(10px);
	}

	.send:active:not(:disabled) {
		transform: translateY(0) scale(0.99);
	}

	.send:focus-visible {
		outline: 2px solid var(--blue-500);
		outline-offset: 6px;
	}

	.send:disabled {
		opacity: 0.65;
		cursor: not-allowed;
	}

	/* Direct contact sits in the open right margin over the shader. */
	.direct {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		margin-top: 2.25rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--border-light);
	}

	.direct-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.25rem 1.25rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.direct-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		min-height: 40px;
		padding: 0.45rem 0;
		border-bottom: 1px solid var(--border-light);
		font-family: 'Instrument Serif', Georgia, serif;
		font-size: 1.15rem;
		font-weight: 400;
		letter-spacing: 0.01em;
		line-height: 1.25;
		color: var(--text);
		text-decoration: none;
		transition:
			color 0.2s ease,
			border-color 0.2s ease;
	}

	.direct-arrow {
		font-size: 0.78rem;
		color: var(--text-muted);
		opacity: 0.65;
		transition:
			transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
			color 0.2s ease,
			opacity 0.2s ease;
	}

	.direct-link:hover,
	.direct-link:focus-visible {
		color: var(--blue-700);
		border-bottom-color: var(--blue-700);
	}

	.direct-link:hover .direct-arrow,
	.direct-link:focus-visible .direct-arrow {
		color: var(--blue-700);
		opacity: 1;
		transform: translate(2px, -2px);
	}

	.direct-link:focus-visible {
		outline: 2px solid var(--blue-500);
		outline-offset: 4px;
		border-radius: 2px;
	}

	:global(html.dark) .direct-link:hover,
	:global(html.dark) .direct-link:focus-visible {
		color: var(--blue-400);
		border-bottom-color: var(--blue-400);
	}

	:global(html.dark) .direct-link:hover .direct-arrow,
	:global(html.dark) .direct-link:focus-visible .direct-arrow {
		color: var(--blue-400);
	}

	/* ─── Responsive ───────────────────────────────────────────────────── */

	@media (min-width: 1080px) {
		.direct {
			position: fixed;
			right: clamp(1.5rem, 3.5vw, 3.5rem);
			bottom: 3rem;
			width: 200px;
			margin: 0;
			padding: 0.5rem 1.05rem;
			border: 1px solid var(--border-light);
			border-radius: 12px;
			background: color-mix(in srgb, var(--bg-card) 76%, transparent);
			backdrop-filter: blur(12px) saturate(1.3);
			-webkit-backdrop-filter: blur(12px) saturate(1.3);
			box-shadow: var(--shadow-aceternity);
			z-index: 2;
		}

		.direct-list {
			grid-template-columns: 1fr;
			gap: 0;
		}

		.direct-link {
			min-height: 36px;
			padding: 0.45rem 0;
		}

		.direct-list li:last-child .direct-link {
			border-bottom: none;
		}
	}

	@media (max-width: 1080px) {
		.band {
			width: 100%;
			border: none;
		}
	}

	@media (max-width: 640px) {
		.stage {
			align-items: flex-start;
			padding: 5.75rem 1.25rem 2.5rem;
		}

		.intro {
			margin-bottom: 1.75rem;
		}

		.intro-title {
			font-size: 2rem;
		}

		.direct {
			margin-top: 2rem;
		}

		.question {
			margin-top: 0.4rem;
		}

		.send {
			width: 100%;
			min-width: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.send,
		.direct-link,
		.direct-arrow {
			transition: none;
		}
	}
</style>
