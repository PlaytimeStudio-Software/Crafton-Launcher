import { ref } from 'vue'

import { get_jre, test_jre } from '@/helpers/jre.js'

export default function useJavaTest() {
	const testingJava = ref(false)
	const javaTestResult = ref<boolean | null>(null)
	let testDebounceTimer: ReturnType<typeof setTimeout> | null = null

	async function testJavaInstallation(path: string, version: number | null) {
		if (testDebounceTimer) {
			clearTimeout(testDebounceTimer)
			testDebounceTimer = null
		}
		if (!path) {
			javaTestResult.value = null
			return
		}
		testingJava.value = true
		try {
			javaTestResult.value =
				version === null ? !!(await get_jre(path)) : await test_jre(path, version)
		} catch {
			javaTestResult.value = false
		}
		testingJava.value = false
	}

	function testJavaInstallationDebounced(path: string, version: number | null, delay = 600) {
		if (testDebounceTimer) clearTimeout(testDebounceTimer)
		if (!path) {
			javaTestResult.value = null
			return
		}
		testDebounceTimer = setTimeout(() => testJavaInstallation(path, version), delay)
	}

	return {
		testingJava,
		javaTestResult,
		testJavaInstallationDebounced,
		testJavaInstallation,
	}
}
