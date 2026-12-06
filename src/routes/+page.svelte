<script lang="ts">
	import { Button, Icon } from 'm3-svelte';
	import iconMail from '@ktibow/iconset-material-symbols/mail-outline';
	import iconCall from '@ktibow/iconset-material-symbols/call-outline';
	import iconCode from '@ktibow/iconset-material-symbols/code';
	import iconOpenInNew from '@ktibow/iconset-material-symbols/open-in-new';
	import iconDarkMode from '@ktibow/iconset-material-symbols/dark-mode-outline';
	import iconLightMode from '@ktibow/iconset-material-symbols/light-mode-outline';
	import AboutMe from '../components/AboutMe.svelte';
	import Skills from '../components/Skills.svelte';
	import Projects from '../components/Projects.svelte';
	import Education from '../components/Education.svelte';
	
	
	let isDark = $state(true);
	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
	}
</script>
<div class="min-h-screen bg-surface text-on-surface">
	<main class="max-w-4xl mx-auto p-4 grid gap-4">
		<div class="flex justify-end">
			<Button
				variant="tonal"
				iconType="full"
				onclick={toggleTheme}
			>
				<Icon icon={isDark ? iconLightMode : iconDarkMode} />
			</Button>
		</div>
		<header class="grid gap-4 place-items-center text-center">
			<img
			src="images/profile.png"
			alt="Adam Grzeszczuk"
			class="w-40 h-40 sm:w-44 sm:h-44 rounded-full shadow-xl object-cover"
			/>
			<h1 class="m3-font-headline-large text-on-surface">Adam Grzeszczuk</h1>
			<nav id="contact" class="flex flex-wrap justify-center gap-4">
				<Button variant="tonal" size="s" iconType="left" href="mailto:grzeszczuk_adam@wp.pl">
					<Icon icon={iconMail} />
					grzeszczuk_adam@wp.pl
				</Button>
				<Button variant="tonal" size="s" iconType="left" href="tel:+48888562810">
					<Icon icon={iconCall} />
					888 562 810
				</Button>
				<Button
					variant="outlined"
					size="s"
					iconType="left"
					href="https://www.linkedin.com/in/adam-grzeszczuk/"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span class="icon-[tabler--brand-linkedin] text-lg"></span>
					LinkedIn
				</Button>
				<Button
					variant="outlined"
					size="s"
					iconType="left"
					href="https://github.com/adamu86"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span class="icon-[tabler--brand-github] text-lg"></span>
					GitHub
				</Button>
			</nav>
		</header>
		<AboutMe />
		<Skills />
		<Projects />
		<Education />
	</main>
</div>
