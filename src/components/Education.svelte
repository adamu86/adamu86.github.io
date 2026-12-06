<script lang="ts">
	import { Card, Icon } from 'm3-svelte';
	import iconSchool from '@ktibow/iconset-material-symbols/school-outline';
	const education = [
		{
			degree: 'Informatyka, studia magisterskie',
			school: 'Politechnika Białostocka',
			years: '02.2025 – 10.2026',
			note: 'Temat pracy: System rekomendacji utworów muzycznych generujący wyniki w postaci playlist'
		},
		{
			degree: 'Informatyka, studia inżynierskie',
			school: 'Politechnika Białostocka',
			years: '10.2021 – 02.2025',
			note: 'Temat pracy: Gra logiczna w aplikacji internetowej opartej o framework JavaScript'
		}
	];
</script>
<section id="education">
	<Card variant="filled">
		<div class="grid gap-4">
			<div class="flex items-center gap-4 text-primary">
				<Icon icon={iconSchool} class="scale-150 ml-1" />
				<h2 class="m3-font-title-large">Wykształcenie</h2>
			</div>
			<div class="grid gap-4 sm:grid-cols-[auto_1fr]">
				{#each education as item}
					<span class="m3-font-label-large text-primary pt-0.5">{item.years}</span>
					<div class="grid gap-2">
						<h3 class="m3-font-title-medium">{item.degree}</h3>
						<p>{item.school}</p>
						<p>{item.note}</p>
					</div>
				{/each}
			</div>
		</div>
	</Card>
</section>
