import { oldFunction } from './deprecated';

// typescript/no-deprecated should fire here because typeAware is enabled.
// In the JSON config repro this rule fires correctly in the VSCode editor.
const result = oldFunction();
console.log(result);
