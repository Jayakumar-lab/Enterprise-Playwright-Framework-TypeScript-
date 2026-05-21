/**
 * Global teardown hook.
 * Reserved for environment cleanup (e.g., deleting test entities).
 */
async function globalTeardown() {
  process.stdout.write('[global-teardown] complete.\n');
}

export default globalTeardown;

