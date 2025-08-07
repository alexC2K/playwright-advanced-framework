import { Page, Route } from '@playwright/test';
import { IMockService, MockData } from './mock-service.interface';

type MockEntry = {
  data: MockData;
  enabled: boolean;
};

export class MockService implements IMockService {
  private _mocks: Array<MockEntry> = new Array<MockEntry>();

  public registerMock(mock: MockData) {
    this._mocks.push({
      data: mock,
      enabled: true,
    });
  }

  public async applyMocks(page: Page): Promise<void> {
    for (const mock of this._mocks) {
      if (mock.enabled) {
        await page.route(mock.data.url, async (route: Route) => {
          if (mock.data.method && route.request().method() !== mock.data.method) {
            route.continue();
            return;
          }
          await route.fulfill({
            status: mock.data.status,
            contentType: mock.data.contentType,
            body: mock.data.body,
          });
        });
      }
    }
  }

  public enableMock(url: string): void {
    const mock = this._mocks.find((m) => m.data.url === url);
    if (mock) {
      mock.enabled = true;
    }
  }

  public disableMock(url: string): void {
    const mock = this._mocks.find((m) => m.data.url === url);
    if (mock) {
      mock.enabled = false;
    }
  }
}
