export function createBatcher(batchFn) {
  let queue = [];
  return key => new Promise((res, rej) => {
    queue.push({ key, res, rej });
    if (queue.length === 1) queueMicrotask(async () => {
      const cur = queue; queue = [];
      try { const vals = await batchFn(cur.map(x => x.key)); cur.forEach((x, i) => x.res(vals[i])); }
      catch (e) { cur.forEach(x => x.rej(e)); }
    });
  });
}
