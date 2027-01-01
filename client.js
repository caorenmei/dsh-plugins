window.__ModuleLoader__.load({
  id: 'dsh-plugins',
  factory() {
    const source = 'plugins.bundle.config';
    const target = 'plugins.row.config';
    const panels = [
      ['dsh-chatgpt-sub', 'chatgpt-subscription'],
      ['ds-harness-remote', 'ds-harness-remote'],
    ];

    return {
      inject: ['slots'],
      apply({ slots }) {
        return slots.inject(target, () => {
          // Watch only the bundle ledger: writing row aliases cannot trigger this subscription.
          const aliases = new Map();
          function sync() {
            const entries = slots.entriesOfSlot?.(source) ?? slots.entries(source);
            for (const [pkg, row] of panels) {
              const entry = entries.find(item => item.options.key === pkg);
              const current = aliases.get(pkg);
              if (current?.entry === entry) continue;
              current?.dispose();
              aliases.delete(pkg);
              if (!entry) continue;
              // Let the DSH renderer supply the upstream locale and injected services.
              const dispose = slots.register({
                name: target,
                key: `dsh-plugins#${row}`,
                locale: entry.locale,
                inject: entry.inject,
              }, entry.component);
              aliases.set(pkg, { entry, dispose });
            }
          }
          sync();
          const unsubscribe = slots.subscribe(source, sync);
          return () => {
            unsubscribe();
            for (const alias of aliases.values()) alias.dispose();
            aliases.clear();
          };
        });
      },
    };
  },
});
