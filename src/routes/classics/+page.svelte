<script lang="ts">
	import { onMount } from 'svelte';

	let launched = false;
	let isolated = true;

	onMount(() => {
		isolated = Boolean(window.crossOriginIsolated);
		if (!isolated && window.location.pathname === '/classics') {
			window.location.replace('/classics/' + window.location.search + window.location.hash);
			return;
		}
		if (!isolated && window.isSecureContext && 'serviceWorker' in navigator) {
			const reloadOnce = () => {
				try {
					if (sessionStorage.getItem('coiReloaded') === '1') return;
					sessionStorage.setItem('coiReloaded', '1');
				} catch (_err) {
					// Ignore storage errors and still reload once.
				}
				window.location.reload();
			};
			navigator.serviceWorker
				.register('/classics/coi-serviceworker.js', { scope: '/classics/' })
				.then(() => navigator.serviceWorker.ready)
				.then(() => {
					if (!window.crossOriginIsolated) {
						reloadOnce();
					}
				})
				.catch((err) => console.warn('COI service worker registration failed:', err));
		}
	});
</script>

<svelte:head>
	<title>Classics Engine — A Princess of Mars (Act 1 Demo)</title>
	<script src="/classics/coi-serviceworker.js"></script>
</svelte:head>

<div class="shadow border m-8 rounded-lg variant-glass-surface p-2">
	<div class="flex flex-wrap items-center justify-between gap-4 m-3">
		<div class="flex items-center gap-3">
			<img
				alt="Classics Engine"
				src="/classics-icon.png"
				width="40"
				height="40"
				class="rounded-md border border-surface-400/50"
			/>
			<div>
				<h1 class="h3">Classics Engine — A Princess of Mars</h1>
				<p class="text-xs opacity-75">Act 1 Playable Tech Demo (Chapters I–II)</p>
			</div>
		</div>
		<div class="flex flex-wrap gap-2">
			<a
				href="/classics/game/index.html"
				target="_blank"
				rel="noreferrer"
				class="btn btn-sm variant-filled-primary"
			>
				Play Fullscreen ↗
			</a>
			<a
				href="/classics/a_princess_of_mars.epub"
				download="a_princess_of_mars.epub"
				class="btn btn-sm variant-soft-secondary"
			>
				Download .epub (Free)
			</a>
		</div>
	</div>

	<p class="m-3">
		Public-domain books are basically the open-source libraries of storytelling—and they're
		incredible source material for games. Verne, Burroughs, Howard, and their contemporaries may
		show their age, but they built the foundation of modern fantasy and sci-fi. The catch is that
		nobody can build an IP moat around public-domain work, so commercial studios almost never give
		these stories a proper treatment.
	</p>
	<p class="m-3">
		During a replay of <em>Final Fantasy VI</em> last year, I realized the 16-bit JRPG format fits
		these adventures like a glove: tight pacing, distinct party roles, and room for real
		storytelling. I first picked up <em>A Princess of Mars</em> in middle school 30+ years ago and
		fell in love with its swashbuckling sci-fi energy. Every five years or so I still revisit the
		first few books—they're quick, pulpy comfort reads—so starting with John Carter was an easy
		call.
	</p>
	<p class="m-3">
		Under the hood, this is built as a reusable <strong>Classics Engine</strong> in Godot 4 so the
		same core RPG, movement, ATB combat, and companion eBook systems can be adapted to other
		public-domain classics—like Jules Verne or the rest of the Barsoom trilogy—as time permits.
	</p>
	<p class="m-3">
		Below is an early <strong>Act 1 tech demo</strong> covering Chapters I–II (the Arizona prologue
		before Barsoom). You can play right in the browser (desktop or phone—landscape fullscreen is
		recommended on mobile) and grab the free public-domain <code>.epub</code> to read the source
		chapters alongside it.
	</p>
</div>

<div class="shadow border m-8 rounded-lg variant-glass-surface p-2">
	{#if !isolated}
		<div class="m-3 rounded-lg border border-warning-500/60 bg-warning-500/15 p-3 text-xs">
			<strong>Note:</strong> Cross-Origin Isolation (<code>SharedArrayBuffer</code>) is not active
			yet. Make sure you're visiting over <strong>HTTPS</strong> or <strong>localhost</strong> (or
			try refreshing once).
		</div>
	{/if}
	{#if !launched}
		<div
			class="flex flex-col items-center justify-center gap-4 rounded-lg border border-surface-500/40 bg-[#080a1c] py-20 px-6 text-center"
		>
			<img
				alt="John Carter gazing at Mars"
				src="/classics/game/index.png"
				width="128"
				height="128"
				class="rounded-lg border border-primary-400/50 shadow-lg"
				style="image-rendering: pixelated;"
			/>
			<div>
				<h2 class="h4 text-white">Act 1: The Cave of Mystery</h2>
				<p class="text-sm opacity-75 mt-1">
					~34 MB WebAssembly build · Works on desktop &amp; mobile (Firefox, Chrome, Safari)
				</p>
			</div>
			<div class="flex flex-wrap justify-center gap-3 mt-1">
				<button
					type="button"
					class="btn variant-filled-primary"
					on:click={() => (launched = true)}
				>
					Play Act 1 Demo
				</button>
				<a
					href="/classics/game/index.html"
					target="_blank"
					rel="noreferrer"
					class="btn variant-ghost-surface"
				>
					Open Fullscreen ↗
				</a>
			</div>
		</div>
	{:else}
		<iframe
			title="Classics Engine — A Princess of Mars Act 1 Tech Demo"
			src="/classics/game/index.html"
			class="w-full h-[560px] md:h-[640px] rounded-lg border border-surface-500/40 bg-[#080a1c]"
			allow="cross-origin-isolated; autoplay; fullscreen"
		></iframe>
	{/if}

	<div class="m-3 text-xs opacity-80 space-y-1">
		<p>
			<strong>Desktop:</strong> <code>Arrows / WASD</code> Move · <code>Enter / Space</code> Interact ·
			<code>M</code> Menu · <code>R</code> Book Companion · <code>H</code> Battle Status Guide ·
			<code>F4</code> Touch Preview
		</p>
		<p>
			<strong>Phone / Touch:</strong> Landscape fullscreen recommended — virtual thumbstick +
			<code>ACT</code> / <code>MENU</code> / <code>BOOK</code> buttons, tap dialogue to advance, tap
			enemies directly to target.
		</p>
	</div>
</div>

<div class="shadow border m-8 rounded-lg variant-glass-surface p-2">
	<h2 class="h3 m-3">What's in This Tech Demo</h2>
	<ul class="list-disc ml-8 m-3 space-y-2">
		<li>
			<strong>Title screen &amp; retro 16-bit SFX</strong> — data-driven launch screen
			(<code>NEW GAME</code> / <code>CONTINUE</code> / free <code>.epub</code>) and 14 synthesized
			16-bit sound effects across menus, exploration, and combat.
		</li>
		<li>
			<strong>Chapters I–II playable prologue</strong> across 7 painted 16-bit Arizona maps, from
			Captain Powell's departure to the Cave of Mystery and the red star Barsoom.
		</li>
		<li>
			<strong>Tactical ATB combat</strong> with telegraphed attacks, interrupts (<code>STAGGER!</code>),
			<code>DEFEND</code> (+2 PP &amp; status block), ranged dodge vs. cover resistance, bouncing
			damage numbers, poison animations, and an in-battle Status Guide (<code>H</code> /
			<code>GUIDE</code>).
		</li>
		<li>
			<strong>Two-layer FF6-style mounts</strong> keeping the exact overworld sprite seated cleanly
			on a 4-frame chestnut horse (ready to reuse for Barsoom thoats).
		</li>
		<li>
			<strong>Companion public-domain eBook</strong> — download the free bundled
			<a href="/classics/a_princess_of_mars.epub" download="a_princess_of_mars.epub" class="underline">
				<em>A Princess of Mars</em> (.epub)
			</a>
			with all 28 chapters + foreword to read along on your phone or e-reader.
		</li>
	</ul>
	<p class="m-3 text-xs opacity-65">
		Independent adaptation of Edgar Rice Burroughs' public-domain 1912 novel (Project Gutenberg
		eBook #62).
	</p>
</div>
