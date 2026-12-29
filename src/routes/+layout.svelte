<script lang="ts">
	import '../app.postcss';
	import { AppShell, AppBar, AppRail, AppRailAnchor } from '@skeletonlabs/skeleton';
	import Icon from '@iconify/svelte';

	export const prerender = true;
	export const trailingSlash = 'always';

	import { page } from '$app/stores';
	//export const ssr = false;
</script>

<!-- App Shell -->
<AppShell>
	<svelte:fragment slot="sidebarLeft">
		<AppRail>
			<AppRailAnchor href="/" selected={$page.url.pathname === '/'}>
				<svelte:fragment slot="lead">
					<Icon icon="solar:home-outline" style="font-size: 24px;"/>
				</svelte:fragment>
				<span>Home</span>
			</AppRailAnchor>
			<AppRailAnchor href="/historicle" selected={$page.url.pathname === '/historicle'}>
				<svelte:fragment slot="lead">
					<img alt="Historicle" src="/historicle.png" width=24 height=24/>
				</svelte:fragment>
				<span>Historicle.ai</span>
			</AppRailAnchor>
			<AppRailAnchor href="/vgc" selected={$page.url.pathname === '/vgc'}>
				<svelte:fragment slot="lead">
					<img alt="Virtual Geocache" src="/vgc-compass.png" width=24 height=24/>
				</svelte:fragment>
				<span>Virtual Geocache</span>
			</AppRailAnchor>
			<AppRailAnchor href="/classics/" data-sveltekit-reload selected={$page.url.pathname.startsWith('/classics')}>
				<svelte:fragment slot="lead">
					<img alt="Classics Engine" src="/classics-icon.png" width=24 height=24 class="rounded"/>
				</svelte:fragment>
				<span>Classics Engine</span>
			</AppRailAnchor>
			<AppRailAnchor href="/gol" selected={$page.url.pathname === '/gol'}>
				<svelte:fragment slot="lead">
					<Icon icon="mdi:grid" style="font-size: 24px;"/>
				</svelte:fragment>
				<span>Game of Life Matrix</span>
			</AppRailAnchor>
			<AppRailAnchor href="/dads" selected={$page.url.pathname === '/dads'}>
				<svelte:fragment slot="lead">
					<Icon icon="gis:contour-map" style="font-size: 24px;"/>
				</svelte:fragment>
				<span>VHPMM</span>
			</AppRailAnchor>
			<AppRailAnchor href="/raptura" selected={$page.url.pathname === '/raptura'}>
				<svelte:fragment slot="lead">
					<Icon icon="material-symbols:stars-rounded" style="font-size: 24px;"/>
				</svelte:fragment>
				<span>Raptura Light Engine</span>
			</AppRailAnchor>
			<AppRailAnchor href="/quotes" selected={$page.url.pathname === '/quotes'}>
				<svelte:fragment slot="lead">
					<Icon icon="jam:message-writing" style="font-size: 24px;"/>
				</svelte:fragment>
				<span>Quotes</span>
			</AppRailAnchor>
			<AppRailAnchor href="/projects" selected={$page.url.pathname === '/projects'}>
				<svelte:fragment slot="lead">
					<Icon icon="octicon:project-symlink-16" style="font-size: 24px;"/>
				</svelte:fragment>
				<span>Projects</span>
			</AppRailAnchor>
			<AppRailAnchor href="/art" selected={$page.url.pathname === '/art'}>
				<svelte:fragment slot="lead">
					<Icon icon="mdi:paint-outline" style="font-size: 24px;"/>
				</svelte:fragment>
				<span>Art</span>
			</AppRailAnchor>
			<AppRailAnchor href="/raptoros" selected={$page.url.pathname === '/raptoros'}>
				<svelte:fragment slot="lead">
					<Icon icon="game-icons:velociraptor" style="font-size: 24px;"/>
				</svelte:fragment>
				<span>RaptorOS</span>
			</AppRailAnchor>
		</AppRail>
	</svelte:fragment>
	<svelte:fragment slot="header">
		<!-- App Bar -->
		<AppBar>
			<svelte:fragment slot="lead">
				<img alt="logo" src="/logo.png" width=32 height=23/>
				<strong class="text-xl uppercase">Austin McElroy, M.S.E.E</strong>
			</svelte:fragment>
			<svelte:fragment slot="trail">
				<a
					class="btn btn-sm variant-ghost-surface"
					href="/resume"
					target="_self"
					rel="noreferrer"
				>
					<Icon icon="mdi:resume" style="font-size: 24px;"/>
				</a>
				<a
					class="btn btn-sm variant-ghost-surface"
					href="https://scholar.google.com/citations?user=Z86_VtYAAAAJ&hl=en"
					target="_blank"
					rel="noreferrer"
				>
					<Icon icon="academicons:google-scholar" style="font-size: 24px;"/>
				</a>
				<a
					class="btn btn-sm variant-ghost-surface"
					href="https://github.com/amcelroy"
					target="_blank"
					rel="noreferrer"
				>
					<Icon icon="mdi:github" style="font-size: 24px;"/>
				</a>
				<a
					class="btn btn-sm variant-ghost-surface"
					href="/contact"
					target="_self"
					rel="noreferrer"
				>
					<Icon icon="teenyicons:contact-outline" style="font-size: 24px;"/>
				</a>
			</svelte:fragment>
		</AppBar>
	</svelte:fragment>
	<!-- Page Route Content -->
	<slot />
</AppShell>
