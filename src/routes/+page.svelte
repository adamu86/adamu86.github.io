<script lang="ts">
	import { Button, Card, Chip, Dialog, Icon, Tabs } from 'm3-svelte';
	import iconMail from '@ktibow/iconset-material-symbols/mail-outline';
	import iconCall from '@ktibow/iconset-material-symbols/call-outline';
	import iconCode from '@ktibow/iconset-material-symbols/code';
	import iconPerson from '@ktibow/iconset-material-symbols/person-outline';
	import iconLayers from '@ktibow/iconset-material-symbols/layers-outline';
	import iconTerminal from '@ktibow/iconset-material-symbols/terminal';
	import iconSchool from '@ktibow/iconset-material-symbols/school-outline';
	import iconOpenInNew from '@ktibow/iconset-material-symbols/open-in-new';
	import iconDarkMode from '@ktibow/iconset-material-symbols/dark-mode-outline';
	import iconLightMode from '@ktibow/iconset-material-symbols/light-mode-outline';

	let isDark = $state(true);
	let previewOpen = $state(false);
	let previewImage = $state({ src: '', alt: '' });
	let activeProjectTab = $state('servers');

	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
	}

	function openPreview(src: string, alt: string) {
		previewImage = { src, alt };
		previewOpen = true;
	}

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

	const projects = [
		{
			id: 'servers',
			tabName: 'Server Monitor',
			title: 'Server Monitor: monitor serwerów Linux',
			paragraphs: [
				'Aplikacja webowa do zdalnego monitorowania i zarządzania serwerami Linux, stworzona podczas praktyk studenckich. Umożliwia monitorowanie obciążenia CPU, pamięci RAM i dysków wraz z zapisem danych historycznych, a także równoległe wykonywanie poleceń na wielu serwerach przez SSH. Pozwala również dodawać i monitorować wybrane usługi oraz przechowywać hasła dostępowe.',
				'Projekt nadal rozwijam: przebudowuję narzędzie od podstaw w oparciu o Clean Architecture, a w przyszłości chcę dodać parę przydatnych funkcji. Zrzuty ekranu przedstawiają nową wersję aplikacji.'
			],
			images: [
				{ src: 'images/srv1.png', alt: 'Panel zarządzania serwerami, widok 1' },
				{ src: 'images/srv2.png', alt: 'Panel zarządzania serwerami, widok 2' }
			],
			tech: ['C#', '.NET', 'Blazor', 'SSH.NET', 'Entity Framework', 'PostgreSQL', 'Docker'],
			repoNote: 'Kod w prywatnym repozytorium, dostępny na życzenie.'
		},
		{
			id: 'musicrec',
			tabName: 'MusicRec',
			title: 'MusicRec: rekomendacje playlist',
			paragraphs: [
				'Praca magisterska poświęcona systemowi rekomendacji muzyki generującemu playlisty. Porównałem neuronowe algorytmy session-based (m.in. GRU4Rec, NARM i STAMP) na dużych zbiorach zawierających logi odsłuchowe prawdziwych użytkowników (30Music i Last.fm 1K), oceniając je m.in. metrykami Recall@20 i MRR@20.',
				'Zaproponowałem modyfikację polegającą na uwzględnieniu metadanych o wykonawcach podczas uczenia modelu oraz przesortowaniu listy rekomendacji według krótkoterminowych preferencji użytkownika. W badanym scenariuszu modyfikacja w zdecydowanej większości przypadków poprawiła wyniki modeli.',
				'Wykraczając poza zakładany zakres pracy, stworzyłem też aplikację, która pokazuje działanie rekomendacji w praktyce.'
			],
			images: [
				{ src: 'images/mgr1.png', alt: 'Aplikacja rekomendacyjna, widok 1' },
				{ src: 'images/mgr2.png', alt: 'Aplikacja rekomendacyjna, widok 2' }
			],
			tech: ['Python', 'PyTorch', 'Pandas', 'Docker'],
			repoUrl: 'https://github.com/adamu86/RecBole'
		},
		{
			id: 'nonogramnest',
			tabName: 'NonogramNest',
			title: 'NonogramNest: gra logiczna',
			paragraphs: [
				'Internetowa gra w nonogramy, którą stworzyłem jako pracę inżynierską. Oprócz standardowego rozwiązywania plansz można w niej podejmować codzienne wyzwania, wybierać poziom trudności, wstrzymywać i wznawiać rozgrywkę oraz tworzyć własne plansze dla innych graczy. Na koncie zapisywane są postępy, a za grę można zdobywać osiągnięcia. To mój największy dotychczasowy projekt.'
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
				'Aplikacja mobilna na Androida do zarządzania stanem magazynowym, napisana w Javie podczas praktyk studenckich. Pozwalała wyszukiwać produkty po nazwie i kodzie EAN, rejestrować wydania towarów klientom oraz obsługiwać zwroty, również częściowe. Operacje były zapisywane w bazie danych, pracownik miał wgląd w ich historię, a połączenie z bazą można było skonfigurować w aplikacji.'
			],
			images: [
				{ src: 'images/app1.jpg', alt: 'Aplikacja magazynowa, widok 1' },
				{ src: 'images/app2.jpg', alt: 'Aplikacja magazynowa, widok 2' },
				{ src: 'images/app3.jpg', alt: 'Aplikacja magazynowa, widok 3' }
			],
			isMobileCrop: true,
			tech: ['Java', 'Android SDK', 'Room', 'LiveData', 'JDBC', 'SQL Server'],
			repoNote: 'Kod w prywatnym repozytorium, dostępny na życzenie.'
		}
	];

	const activeProject = $derived(projects.find((p) => p.id === activeProjectTab) ?? projects[0]);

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

<div class="min-h-screen bg-surface text-on-surface">
	<main class="max-w-4xl mx-auto p-4 grid gap-4">
		<div class="flex justify-end">
			<Button
				variant="tonal"
				iconType="full"
				aria-label={isDark ? 'Przełącz na jasny motyw' : 'Przełącz na ciemny motyw'}
				onclick={toggleTheme}
			>
				<Icon icon={isDark ? iconLightMode : iconDarkMode} />
			</Button>
		</div>

		<header class="grid gap-4 place-items-center text-center">
			<img
				src="images/profile.png"
				alt="Adam Grzeszczuk"
				class="w-40 h-40 sm:w-44 sm:h-44 rounded-full object-cover"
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
					<Icon icon={iconOpenInNew} />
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
					<Icon icon={iconCode} />
					GitHub
				</Button>
			</nav>
		</header>

		<section id="about">
			<Card variant="filled">
				<div class="grid gap-4">
					<div class="flex items-center gap-4 text-primary">
						<Icon icon={iconPerson} class="scale-150 ml-1"/>
						<h2 class="m3-font-title-large text-on-surface">O mnie</h2>
					</div>
					<div class="grid gap-2 m3-font-body-large text-on-surface-variant">
						<p>Absolwent Wydziału Informatyki Politechniki Białostockiej z zamiłowaniem do frontendu.</p>
						<p>Najbardziej motywuje mnie tworzenie aplikacji, z których ktoś faktycznie korzysta.</p>
						<p>Prywatnie interesuję się muzyką i amatorsko gram na gitarze akustycznej.</p>
						<p>Szukam stażu lub pierwszej pracy jako początkujący programista.</p>
					</div>
				</div>
			</Card>
		</section>

		<section id="skills">
			<Card variant="filled">
				<div class="grid gap-4">
					<div class="flex items-center gap-4 text-primary">
						<Icon icon={iconLayers} class="scale-150 ml-1"/>
						<h2 class="m3-font-title-large text-on-surface">Stack</h2>
					</div>
                    <p class="m3-font-body-large text-on-surface-variant">
                        Jestem otwarty na stanowiska frontendowe, backendowe oraz fullstackowe. Najlepiej
                        programuje mi się w C# i .NET i chciałbym dalej rozwijać się w tym ekosystemie. 
                        Na frontendzie najwięcej pracowałem z Vue.js i Tailwind CSS. Dbam o szczegóły, nawet
                        te pozornie nieistotne.
                    </p>
					<div class="grid gap-6">
						{#each stackGroups as group}
							<div class="grid gap-1.5">
								<span class="m3-font-label-large text-on-surface-variant">{group.label}</span>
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

		<section id="projects">
			<Card variant="filled">
				<div class="grid gap-4">
					<div class="flex items-center gap-4 text-primary">
						<Icon icon={iconTerminal} class="scale-150 ml-1" />
						<h2 class="m3-font-title-large text-on-surface">Projekty</h2>
					</div>

					<div class="rounded-lg overflow-hidden">
						<Tabs
							bind:tab={activeProjectTab}
							items={projects.map((p) => ({ name: p.tabName, value: p.id }))}
						/>
					</div>

					<div class="grid gap-4 pt-1">
						<h3 class="m3-font-title-medium text-on-surface">{activeProject.title}</h3>

						<div class="grid gap-2 m3-font-body-medium text-on-surface-variant">
							{#each activeProject.paragraphs as paragraph}
								<p>{paragraph}</p>
							{/each}
						</div>

						<div class="flex gap-2 w-full">
							{#each activeProject.images as img}
								<button
									type="button"
									class="flex-1 min-w-0 cursor-zoom-in rounded-sm overflow-hidden border border-outline-variant bg-surface-container-low p-0 focus-visible:outline-2 focus-visible:outline-primary"
									onclick={() => openPreview(img.src, img.alt)}
								>
									<img
										src={img.src}
										alt={img.alt}
										class="w-full h-44 sm:h-52 object-cover {activeProject.isMobileCrop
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
									variant="tonal"
									size="s"
									iconType="left"
									href={activeProject.repoUrl}
									target="_blank"
									rel="noopener noreferrer"
								>
									<Icon icon={iconCode} />
									Kod na GitHubie
								</Button>
							{:else if activeProject.repoNote}
								<span class="m3-font-body-small text-on-surface-variant">
									{activeProject.repoNote}
								</span>
							{/if}
						</div>
					</div>
				</div>
			</Card>
		</section>

		<section id="education">
			<Card variant="filled">
				<div class="grid gap-4">
					<div class="flex items-center gap-4 text-primary">
						<Icon icon={iconSchool} class="scale-150 ml-1"/>
						<h2 class="m3-font-title-large text-on-surface">Wykształcenie</h2>
					</div>

					<div class="grid gap-4 sm:grid-cols-[auto_1fr]">
						{#each education as item, i}
                            <span class="m3-font-label-large text-primary pt-0.5">{item.years}</span>
                            <div class="grid gap-2">
                                <h3 class="m3-font-title-medium text-on-surface">{item.degree}</h3>
                                <p class="m3-font-body-medium text-on-surface-variant">{item.school}</p>
                                <p class="m3-font-body-small text-on-surface-variant">{item.note}</p>
                            </div>
						{/each}
					</div>
				</div>
			</Card>
		</section>
	</main>
</div>

<Dialog headline={""} bind:open={previewOpen}>
	<img
		src={previewImage.src}
		alt={previewImage.alt}
		class="max-h-[100vh]! w-auto max-w-full rounded-xl mx-auto"
	/>
	{#snippet buttons()}
		<Button variant="tonal">Zamknij</Button>
	{/snippet}
</Dialog>
