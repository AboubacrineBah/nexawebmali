import fr from '../locales/app-fr.json';
import en from '../locales/app-en.json';
import bm from '../locales/app-bm.json';
import zh from '../locales/app-zh.json';
import ru from '../locales/app-ru.json';

const catalogs = { fr, en, bm, zh, ru };

function getStructure(value) {
  if (Array.isArray(value)) return ['array', value.map(getStructure)];
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, getStructure(value[key])]));
  }
  return typeof value;
}

test('les catalogues partagent la même structure d’interface et de projets', () => {
  const frenchUi = Object.fromEntries(Object.entries(fr).filter(([key]) => key !== 'projects'));
  const { projects: englishProjects, ...englishUi } = en;
  const expectedUiStructure = getStructure(frenchUi);
  const expectedProjectStructure = getStructure(englishProjects);

  for (const [language, catalog] of Object.entries(catalogs)) {
    const { projects, ...ui } = catalog;
    expect(getStructure(ui), `structure UI ${language}`).toEqual(expectedUiStructure);
    if (language !== 'fr') {
      expect(getStructure(projects), `structure projets ${language}`).toEqual(expectedProjectStructure);
    }
  }
});
