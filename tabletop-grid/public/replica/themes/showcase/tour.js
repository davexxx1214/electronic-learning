// 只在 ?shot&tour=… 的大厅显示对照工具。切换时保留相机、天气和动画进度。
const stops = {
  plant: ['火电厂', [-88, 5.55, 37], 76, -0.23, 0.31],
  yard: ['变电站', [-40, 1.42, 40], 29, -0.46, 0.47],
  river: ['跨河段', [-59, 1.67, 39], 65, -0.18, 0.48],
  town: ['居民区', [-19, 1.58, 57], 61, 0.32, 0.53],
  valley: ['全景', [-56, 0.2, 44], 189, 0.06, 0.51],
};

export function tour(lab, showcase, first) {
  if (!Object.hasOwn(stops, first) || lab.slug || !lab.flags.shot) return;
  const { stage, hud } = lab;
  // 首次加载可能仍在完成路由。只在大厅准备就绪后再接管镜头。
  if (lab.busy || !document.querySelector('#app[data-ready="1"]')) {
    const done = stage.onUpdate(() => {
      if (lab.busy || !document.querySelector('#app[data-ready="1"]')) return;
      done();
      tour(lab, showcase, first);
    });
    return;
  }
  hud.setHidden(true);
  hud.el.inert = true;
  hud.el.style.visibility = 'hidden';
  // 大厅近裁面为 20，近距离观察时会截断前排设备。退出取景页后恢复大厅配置。
  stage.camera.near = 2;
  stage.camera.updateProjectionMatrix();
  const bar = document.createElement('nav');
  bar.id = 'grid-tour';
  bar.setAttribute('aria-label', '样板区对照');
  function button(text, action) {
    const node = document.createElement('button');
    node.type = 'button';
    node.textContent = text;
    node.addEventListener('click', action);
    bar.append(node);
    return node;
  }
  const buttons = new Map();
  function focus(key, animate) {
    const [, target, dist, az, el] = stops[key];
    const view = { target, dist, az, el, focusRange: key === 'valley' ? 45 : 24, blur: 32 };
    if (animate) stage.flyTo(view, 0.95);
    else stage.setView(view);
    for (const [id, btn] of buttons) btn.setAttribute('aria-pressed', String(id === key));
    const url = new URL(location.href);
    url.searchParams.set('tour', key);
    history.replaceState(history.state, '', url);
  }
  for (const [key, [title]] of Object.entries(stops)) {
    buttons.set(
      key,
      button(title, () => focus(key, true)),
    );
  }
  let active = true;
  const flip = button('查看原版', () => {
    active = !active;
    showcase.toggle(active);
    flip.textContent = active ? '查看原版' : '查看样板';
  });
  flip.className = 'compare';
  const leave = () => location.assign(new URL('./', location.href));
  button('回大厅', leave);
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') leave();
      if (['escape', 'h', 'p', 'n'].includes(e.key.toLowerCase())) e.stopImmediatePropagation();
    },
    true,
  );
  document.body.append(bar);
  focus(first, false);
}
