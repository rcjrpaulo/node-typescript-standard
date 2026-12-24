import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const listen = vi.fn();

vi.mock('../src/app', () => ({ default: { listen } }));

describe('inicialização do servidor', () => {
  beforeEach(() => {
    vi.resetModules();
    listen.mockClear();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('usa a porta 3333 quando PORT não está definida', async () => {
    vi.stubEnv('PORT', undefined);

    await import('../src/server');

    expect(listen).toHaveBeenCalledTimes(1);
    expect(listen.mock.calls[0][0]).toBe(3333);
  });

  it('usa a porta da variável PORT quando ela está definida', async () => {
    vi.stubEnv('PORT', '4000');

    await import('../src/server');

    expect(listen).toHaveBeenCalledTimes(1);
    expect(listen.mock.calls[0][0]).toBe('4000');
  });

  it('avisa no console quando o servidor sobe', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    await import('../src/server');
    const onListening = listen.mock.calls[0][1];
    onListening();

    expect(log).toHaveBeenCalledWith('Server started !');
  });
});
