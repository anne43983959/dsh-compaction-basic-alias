import CompactionEngine from '../dsh-compaction-engine/index.js';

export default class LocalCompactionAlias extends CompactionEngine {
  constructor(ctx, config = {}) {
    super(ctx, config);
    this.ctx.logger.info('dsh-compaction-engine alias loaded for PTC');
  }
}
