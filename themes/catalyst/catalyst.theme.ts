// The catalyst theme. `astryx experimental theme editor` wrote this file once and never changes it again.
// The checked settings live in catalyst.settings.json and the generated catalyst.settings.ts;
// change them with `astryx experimental theme editor set catalyst ...`. Add your own changes below: they win over the settings.
import {defineTheme} from '@astryxdesign/core/theme';
import {catalystSettings} from './catalyst.settings';

export const catalystTheme = defineTheme({
  extends: catalystSettings,
  name: 'catalyst',
});
