<script lang="ts">
	import { Card, Chip, Icon } from 'm3-svelte';
	import iconLayers from '@ktibow/iconset-material-symbols/layers-outline';
	const stackGroups = [
		{
			label: 'Języki programowania',
			items: ['C#', 'SQL', 'JavaScript', 'Python']
		},
		{
			label: 'Frameworki i biblioteki',
			items: ['.NET', 'Blazor', 'Vue.js', 'Tailwind CSS']
		},
		{
			label: 'Narzędzia i systemy',
			items: ['Git', 'Docker', 'Linux (Ubuntu)']
		}
	];
</script>
<section id="skills">
	<Card variant="filled">
		<div class="grid gap-4">
			<div class="flex items-center gap-4 text-primary">
				<Icon icon={iconLayers} class="scale-150 ml-1" />
				<h2 class="m3-font-title-large">Stack</h2>
			</div>
			<p class="m3-font-body-large">
				Jestem otwarty na stanowiska frontendowe, backendowe oraz fullstackowe. Najlepiej
				pracuje mi się w C# i .NET i chciałbym dalej rozwijać się w tym ekosystemie.
				Na frontendzie najwięcej do czynienia miałem z Vue.js i Tailwind CSS. Swoje
				projekty staram się konteneryzować w Dockerze.
			</p>
			<div class="grid gap-4">
				{#each stackGroups as group}
					<div class="grid gap-2">
						<span>{group.label}</span>
						<div class="flex flex-wrap gap-2">
							{#each group.items as tech}
								<Chip variant="input" onclick={() => {}}>{tech}</Chip>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</Card>
</section>
