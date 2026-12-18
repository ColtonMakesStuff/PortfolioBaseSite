import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app.component';
import { routes } from './app.routes';

describe('portfolio navigation', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it('shows the home page', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.textContent).toContain('Thoughtful work.');
  });

  it('shows the main navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('nav[aria-label="Main navigation"]')?.textContent).toContain('Resume');
  });

  it.each([
    ['/about', 'A little about me'],
    ['/projects', 'Ideas into action'],
    ['/experience', 'Experience shapes everything'],
    ['/resume', 'The short version'],
  ])('renders %s', async (path, heading) => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(path);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(heading);
  });

  it('redirects unknown routes home', async () => {
    const harness = await RouterTestingHarness.create('/not-a-page');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Thoughtful work.');
  });
});
