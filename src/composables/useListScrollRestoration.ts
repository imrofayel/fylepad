import { nextTick, watch, type WatchSource } from "vue";
import { useScrollRestoration } from "vue-router/experimental";

/**
 * Scroll restoration for a page whose list loads after a reload: restore again once it is ready.
 */
export function useListScrollRestoration(ready: WatchSource<boolean>) {
  const { scroll } = useScrollRestoration();
  watch(ready, async (isReady, wasReady) => {
    if (!isReady || wasReady) return;
    await nextTick();
    scroll();
  });
}
