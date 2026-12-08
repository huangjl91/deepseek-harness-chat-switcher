window.__ModuleLoader__.load({
  id: 'deepseek-harness-chat-switcher',
  factory: () => ({
    apply(ctx) {
      const bridge = globalThis.dshChatModes;
      // A browser surface (phone or remote web UI) has no desktop bridge. Return
      // instead of throwing: the throw aborts the whole web boot, while an inert
      // plugin only disables the chat switcher on that surface.
      if (!bridge || bridge.protocolVersion !== 1) return;
      ctx.effect(() => {
        const ready = bridge.activate();
        return async () => { await ready; await bridge.deactivate(); };
      }, 'chat-modes: desktop presentation');
    }
  })
});
