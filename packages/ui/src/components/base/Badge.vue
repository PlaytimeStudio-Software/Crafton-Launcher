<template>
	<span :class="'version-badge ' + color">
		<span class="circle" /> {{ capitalizeString(type) }}
	</span>
</template>

<script setup lang="ts">
import { capitalizeString } from '@crafton/utils'

defineProps<{
	type: string
	color?: string
}>()
</script>
<style lang="scss" scoped>
.version-badge {
	display: flex;
	align-items: center;
	font-weight: bold;
	width: fit-content;
	--badge-color: var(--color-gray);
	color: var(--badge-color);

	.circle {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		display: inline-block;
		margin-right: 0.25rem;
		background-color: var(--badge-color);
	}

	&.red {
		--badge-color: var(--color-red);
	}

	&.orange {
		--badge-color: var(--color-orange);
	}

	&.green {
		--badge-color: var(--color-green);
	}

	&.blue {
		--badge-color: var(--color-blue);
	}

	&.purple {
		--badge-color: var(--color-purple);
	}

	&.gray {
		--badge-color: var(--color-gray);
	}

	&::first-letter {
		text-transform: capitalize;
	}
}
</style>
