async () => {
  const results = [];
  const fixtures = [];
  const assert = (name, condition) => results.push({ name, passed: Boolean(condition) });
  const add = element => {
    fixtures.push(element);
    document.documentElement.append(element);
    return element;
  };

  const fixtureStyle = add(document.createElement('style'));
  fixtureStyle.textContent = `
    .kgs-fixture-blur, .kgs-fixture-progressive {
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
    }
    .kgs-fixture-blur::before, .kgs-fixture-blur::after,
    .kgs-fixture-progressive::before, .kgs-fixture-progressive::after {
      content: "";
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
    }
    .kgs-fixture-control {
      filter: blur(1px);
      backdrop-filter: blur(1.5px);
      -webkit-backdrop-filter: blur(1.5px);
    }
    .kgs-fixture-control::before, .kgs-fixture-control::after {
      content: "";
      backdrop-filter: blur(1.5px);
      -webkit-backdrop-filter: blur(1.5px);
    }
  `;

  const options = window.__kickGpuSaverTestOptions || {};
  const expectedEnabled = options.expectedEnabled ?? true;
  const style = document.getElementById('kick-gpu-saver-style');
  const initialStyleDisabled = style?.disabled;

  // Catches a missing optimization style element.
  assert('optimization style is installed', Boolean(style));

  // Exercise CSS with the rules enabled, independently of the saved-state scenario.
  if (style) style.disabled = false;

  // Catches selectors that only match elements present during initial page load.
  const ambient = add(document.createElement('canvas'));
  ambient.className = 'fixture saturate-[var(--ambient-saturate,1.5)]';

  // Catches an infinite marquee that is not actually disabled.
  const marquee = add(document.createElement('div'));
  marquee.className = 'fixture animate-leaderboards-marquee';
  marquee.style.animationName = 'leaderboards-marquee';

  const blur = add(document.createElement('div'));
  blur.className = 'fixture backdrop-blur-[22px] kgs-fixture-blur';
  const progressive = add(document.createElement('div'));
  progressive.className = 'fixture progressive-blur-shade kgs-fixture-progressive';
  const control = add(document.createElement('div'));
  control.className = 'fixture kgs-fixture-control';

  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  assert('late ambient canvas is hidden', getComputedStyle(ambient).display === 'none');
  assert('leaderboard marquee is stopped', getComputedStyle(marquee).animationName === 'none');
  assert('backdrop blur is removed', getComputedStyle(blur).backdropFilter === 'none');
  assert('backdrop blur is removed from ::before', getComputedStyle(blur, '::before').backdropFilter === 'none');
  assert('backdrop blur is removed from ::after', getComputedStyle(blur, '::after').backdropFilter === 'none');
  assert('progressive blur is removed', getComputedStyle(progressive).backdropFilter === 'none');
  assert('unrelated visual filters are preserved', getComputedStyle(control).filter === 'blur(1px)');
  assert('unrelated backdrop filters are preserved', getComputedStyle(control).backdropFilter === 'blur(1.5px)');
  assert('unrelated backdrop filters are preserved on ::before', getComputedStyle(control, '::before').backdropFilter === 'blur(1.5px)');
  assert('unrelated backdrop filters are preserved on ::after', getComputedStyle(control, '::after').backdropFilter === 'blur(1.5px)');

  if (style) style.disabled = initialStyleDisabled;

  const toggles = document.querySelectorAll('#kick-gpu-saver-toggle');
  const toggle = toggles[0];

  // Catches UI initialization that never runs or creates duplicate controls.
  assert('exactly one toggle is installed', toggles.length === 1);
  assert('saved initial state is applied immediately', style?.disabled === !expectedEnabled);

  if (toggle && style) {
    toggle.click();
    assert('click toggles optimization styles', style.disabled === expectedEnabled);
    assert('ARIA state describes enabled optimization', toggle.getAttribute('aria-pressed') === String(!style.disabled));
    assert('button label describes enabled optimization', toggle.textContent.includes(style.disabled ? 'OFF' : 'ON'));

    if (!options.storageDenied) {
      // Catches clicks that change appearance without persisting the selected state.
      assert('click persists selected state', localStorage.getItem('kick-gpu-saver:enabled') === String(!expectedEnabled));
    }

    toggle.click();
    assert('second click restores initial state', style.disabled === !expectedEnabled);
    assert('second click restores ARIA state', toggle.getAttribute('aria-pressed') === String(expectedEnabled));
  }

  fixtures.forEach(element => element.remove());
  const failed = results.filter(result => !result.passed);
  return { passed: failed.length === 0, total: results.length, failed };
}
