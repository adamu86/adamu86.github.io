<script lang="ts">
	import { Card, Icon } from 'm3-svelte';
	import iconPerson from '@ktibow/iconset-material-symbols/person-outline';
</script>
<section id="about">
	<Card variant="filled">
		<div class="grid gap-4">
			<div class="flex items-center gap-4 text-primary">
				<Icon icon={iconPerson} class="scale-150 ml-1" />
				<h2 class="m3-font-title-large">O mnie</h2>
			</div>
			<div class="grid gap-2 m3-font-body-large">
				<p>Absolwent Wydziału Informatyki Politechniki Białostockiej.</p>
				<p>Najbardziej motywuje mnie tworzenie aplikacji, z których ktoś faktycznie korzysta.</p>
				<p>Prywatnie interesuję się muzyką i amatorsko gram na gitarze akustycznej.</p>
				<p>Szukam stażu lub pierwszej pracy jako początkujący programista.</p>
			</div>
		</div>
	</Card>
</section>
