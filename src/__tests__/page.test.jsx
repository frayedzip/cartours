import Home from '@/src/app/page';

describe('Home page module', () => {
  it('exports a component function', () => {
    expect(Home).toBeDefined();
    expect(typeof Home).toBe('function');
  });
});

