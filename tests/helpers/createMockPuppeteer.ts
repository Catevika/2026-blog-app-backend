import type { Browser, BrowserContext, Page } from "puppeteer";
import type { Mock } from "vitest";
import { vi } from "vitest";

export function createMockPuppeteer() {
	const page = {
		setExtraHTTPHeaders: vi.fn() as Mock<(headers: Record<string, string>) => void>,
		setViewport: vi.fn() as Mock<(viewport: { width: number; height: number }) => void>,

		goto: vi.fn().mockResolvedValue(undefined) as Mock<
			(url: string, options?: Parameters<Page["goto"]>[1]) => Promise<void>
		>,

		evaluate: vi.fn().mockResolvedValue(undefined) as Mock<
			(...args: Parameters<Page["evaluate"]>) => Promise<unknown>
		>,

		waitForSelector: vi.fn().mockResolvedValue(undefined) as Mock<
			(selector: string, options?: Parameters<Page["waitForSelector"]>[1]) => Promise<void>
		>,

		waitForNetworkIdle: vi.fn().mockResolvedValue(undefined) as Mock<
			(timeout?: number, options?: unknown) => Promise<void>
		>,

		emulateMediaType: vi.fn().mockResolvedValue(undefined) as Mock<
			(type: Parameters<Page["emulateMediaType"]>[0]) => Promise<void>
		>,

		$: vi.fn().mockResolvedValue(true) as Mock<(selector: string) => Promise<unknown>>,

		pdf: vi.fn().mockResolvedValue(Buffer.from("fake-pdf-data")) as Mock<
			(options?: Parameters<Page["pdf"]>[0]) => Promise<Buffer>
		>,
	};

	const browserContext = {
		setCookie: vi.fn() as Mock<
			(cookie: Parameters<BrowserContext["setCookie"]>[0]) => Promise<void>
		>,
	};

	const browser = {
		newPage: vi.fn().mockResolvedValue(page as unknown as Page) as Mock<() => Promise<Page>>,
		close: vi.fn().mockResolvedValue(undefined) as Mock<() => Promise<void>>,
		defaultBrowserContext: vi.fn().mockReturnValue(browserContext),
	};

	return {
		page: page as unknown as Page,
		browser: browser as unknown as Browser,
		raw: {
			page,
			browser: browser as unknown as Browser,
			browserContext,
		},
	};
}
