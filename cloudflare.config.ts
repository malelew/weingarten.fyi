import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'weingarten-fyi',
		compatibilityDate: '2026-12-08',
		domains: ['weingarten.fyi']
	}
});
