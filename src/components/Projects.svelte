<script lang="ts">
	import { Button, Card, Chip, Dialog, Icon, VariableTabs } from 'm3-svelte';
	import iconCode from '@ktibow/iconset-material-symbols/code';
	import iconTerminal from '@ktibow/iconset-material-symbols/terminal';
	import iconClose from '@ktibow/iconset-material-symbols/close';
	let previewOpen = $state(false);
	let previewImage = $state({ src: '', alt: '' });
	let activeProjectTab = $state('servers');
	function openPreview(src: string, alt: string) {
		previewImage = { src, alt };
		previewOpen = true;
	}
	const projects = [
		{
			id: 'servers',
			tabName: 'Server Monitor',
			title: 'Server Monitor: zarządzanie serwerami Linux',
			paragraphs: [
				'Aplikacja webowa do zdalnego monitorowania i zarządzania serwerami Linux, stworzona podczas praktyk studenckich. Pokazuje status serwerów, czas działania oraz obciążenie CPU, pamięci RAM i dysków, zapisując dane historyczne w konfigurowalnym interwale. Umożliwia też równoległe wykonywanie poleceń na wielu serwerach przez protokół SSH, monitorowanie wybranych usług oraz przechowywanie danych logowania do usług w prostym menedżerze haseł przypisanych do maszyn.',
				'Projekt nadal rozwijam. Widząc jego potencjał, postanowiłem przebudować go od podstaw w oparciu o Clean Architecture, a przy okazji lepiej poznać to podejście. Zrzuty ekranu przedstawiają nową wersję aplikacji.'
			],
			images: [
				{ src: 'images/srv1.png' },
				{ src: 'images/srv2.png' }
			],
			tech: ['C#', '.NET', 'Blazor', 'SSH.NET', 'Entity Framework', 'PostgreSQL', 'Docker'],
			repoNote: 'Kod w prywatnym repozytorium, dostępny na życzenie.'
		},
		{
			id: 'musicrec',
			tabName: 'MusicRec',
			title: 'MusicRec: system rekomendacji muzyki',
			paragraphs: [
				'Praca magisterska poświęcona systemowi rekomendacji muzyki generującemu playlisty. Porównałem neuronowe algorytmy session-based (m.in. GRU4Rec, NARM i STAMP) na dużych zbiorach zawierających logi odsłuchowe prawdziwych użytkowników (30Music i Last.fm 1K), oceniając je metrykami takimi jak Recall i Mean Reciprocal Rank.',
				'Zaproponowałem modyfikację polegającą na uwzględnieniu metadanych o wykonawcach podczas uczenia modelu oraz ponownym uporządkowaniu listy rekomendacji według krótkoterminowych preferencji użytkownika. W zdecydowanej większości badanych przypadków modyfikacja poprawiła wyniki modeli.',
				'Poza zakresem pracy stworzyłem też aplikację, która pokazuje działanie rekomendacji w praktyce.'
			],
			images: [
				{ src: 'images/mgr1.png' },
				{ src: 'images/mgr2.png' }
			],
			tech: ['Python', 'PyTorch', 'Pandas', 'Docker'],
			repoUrl: 'https://github.com/adamu86/RecBole'
		},
		{
			id: 'nonogramnest',
			tabName: 'NonogramNest',
			title: 'NonogramNest: gra logiczna',
			paragraphs: [
				'Internetowa gra w nonogramy, którą stworzyłem jako pracę inżynierską. Oprócz standardowego rozwiązywania plansz można w niej podejmować codzienne wyzwania, wybierać poziom trudności, wstrzymywać i wznawiać grę oraz tworzyć własne plansze dla innych graczy. Na koncie zapisywane są postępy, a za grę można zdobywać osiągnięcia i rywalizować z innymi w rankingu. To mój największy dotychczasowy projekt.'
			],
			images: [
				{ src: 'images/inz1.png', alt: 'Gra w nonogramy, widok 1' },
				{ src: 'images/inz2.png', alt: 'Gra w nonogramy, widok 2' }
			],
			tech: ['JavaScript', 'Vue.js', 'Tailwind CSS', 'Express.js', 'Sequelize', 'PostgreSQL'],
			repoUrl: 'https://github.com/adamu86/nonogram-nest'
		},
		{
			id: 'warehouse',
			tabName: 'Stan magazynu',
			title: 'Stan magazynu: aplikacja na Androida',
			paragraphs: [
				'Aplikacja mobilna na Androida do zarządzania stanem magazynowym, napisana w Javie podczas praktyk studenckich. Pozwala wyszukiwać produkty po nazwie i kodzie EAN, rejestrować wydania towarów klientom oraz obsługiwać zwroty, również częściowe. Operacje są zapisywane w bazie danych, pracownik ma wgląd w ich historię, a połączenie z bazą można skonfigurować w aplikacji.'
			],
			images: [
				{ src: 'images/app1.jpg' },
				{ src: 'images/app2.jpg' },
				{ src: 'images/app3.jpg' }
			],
			isMobileCrop: true,
			tech: ['Java', 'Android SDK', 'Room', 'LiveData', 'JDBC', 'SQL Server'],
			repoNote: 'Kod w prywatnym repozytorium, dostępny na życzenie.'
		}
	];
	const activeProject = $derived(projects.find((p) => p.id === activeProjectTab) ?? projects[0]);
</script>
<section id="projects">
	<Card variant="filled">
		<div class="grid gap-4">
			<div class="flex items-center gap-4 text-primary">
				<Icon icon={iconTerminal} class="scale-150 ml-1" />
				<h2 class="m3-font-title-large">Projekty</h2>
			</div>
			<div class="rounded-lg overflow-hidden tabs-wrap">
				<VariableTabs
					secondary
					bind:tab={activeProjectTab}
					items={projects.map((p) => ({ name: p.tabName, value: p.id }))}
				/>
			</div>
			<div class="grid gap-4 pt-1">
				<h3 class="m3-font-title-medium">{activeProject.title}</h3>
				<div class="grid gap-4">
					{#each activeProject.paragraphs as paragraph}
						<p>{paragraph}</p>
					{/each}
				</div>
				<div class="flex gap-4 w-full">
					{#each activeProject.images as img}
						<button
							type="button"
							class="flex-1 min-w-0 cursor-zoom-in rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low p-0 focus-visible:outline-2 focus-visible:outline-primary"
							onclick={() => openPreview(img.src, '')}
						>
							<img
								src={img.src}
								alt=""
								class="w-full h-52 sm:h-58 object-cover {activeProject.isMobileCrop
									? 'object-center'
									: 'object-top'}"
							/>
						</button>
					{/each}
				</div>
				<div class="flex flex-wrap gap-2">
					{#each activeProject.tech as tech}
						<Chip variant="input" onclick={() => {}}>{tech}</Chip>
					{/each}
				</div>
				<div class="flex items-center justify-between">
					{#if activeProject.repoUrl}
						<Button
							square
							variant="outlined"
							size="xs"
							iconType="left"
							href={activeProject.repoUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							<Icon icon={iconCode} />
							Kod na GitHubie
						</Button>
					{:else if activeProject.repoNote}
						<span class="m3-font-body-medium text-on-surface-variant">
							{activeProject.repoNote}
						</span>
					{/if}
				</div>
			</div>
		</div>
	</Card>
</section>
<div
	class={activeProject.id === 'servers'
		? '[&>dialog]:max-w-[92vw]! [&>dialog]:sm:max-w-5xl! fixed'
		: activeProject.isMobileCrop
			? '[&>dialog]:max-w-sm! fixed'
			: '[&>dialog]:max-w-[90vw]! [&>dialog]:sm:max-w-4xl! fixed'}
>
	<Dialog headline={''} bind:open={previewOpen}>
		<img
			src={previewImage.src}
			alt={previewImage.alt}
			class="{activeProject.isMobileCrop
				? 'max-h-[65vh]'
				: 'max-h-[82vh]'} w-auto max-w-full rounded-xl mx-auto"
		/>
		{#snippet buttons()}
			<Button variant="tonal">
				Zamknij
			</Button>
		{/snippet}
	</Dialog>
</div>

<style>
  .tabs-wrap > :global(.m3-container) {
    padding-inline: 0;
  }
  .tabs-wrap :global(input) {
    position: fixed;
    top: 50%;
    left: 50%;
  }
</style>