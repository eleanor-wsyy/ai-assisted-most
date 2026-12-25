export type IconicBuildingPair = {
  id: string;
  shortLabel: string;
  titleEn: string;
  titleZh: string;
  imageA: string;
  imageB: string;
  labelA: string;
  labelB: string;
};

const ICONIC_ROOT = `${import.meta.env.BASE_URL}iconic_buildings`;

export const ICONIC_BUILDING_PAIRS: IconicBuildingPair[] = [
  {
    id: 'I01',
    shortLabel: 'MIT Dome vs. Simmons',
    titleEn: 'MIT Campus: Great Dome (1916) vs. Simmons Hall by Steven Holl (2002)',
    titleZh: 'MIT 校内：大穹顶 (1916) vs. Steven Holl 宿舍 (2002)',
    imageA: `${ICONIC_ROOT}/I01_A.jpg`,
    imageB: `${ICONIC_ROOT}/I01_B.jpg`,
    labelA: 'MIT Great Dome (1916)',
    labelB: 'MIT Simmons Hall (Steven Holl, 2002)',
  },
  {
    id: 'I02',
    shortLabel: 'Harvard vs. Yale',
    titleEn: 'Ivy League: Harvard Memorial Hall (1878) vs. Yale Beinecke Library (1963)',
    titleZh: '常春藤：哈佛纪念堂 (1878) vs. 耶鲁 Beinecke 图书馆 (1963)',
    imageA: `${ICONIC_ROOT}/I02_A.jpg`,
    imageB: `${ICONIC_ROOT}/I02_B.jpg`,
    labelA: 'Harvard Memorial Hall (1878)',
    labelB: 'Yale Beinecke Library (1963)',
  },
  {
    id: 'I03',
    shortLabel: 'Stanford vs. UChicago',
    titleEn: 'Stanford Memorial Church (1903) vs. UChicago Mansueto Library (2011)',
    titleZh: '斯坦福纪念教堂 (1903) vs. 芝大玻璃罩图书馆 (2011)',
    imageA: `${ICONIC_ROOT}/I03_A.jpg`,
    imageB: `${ICONIC_ROOT}/I03_B.jpg`,
    labelA: 'Stanford Memorial Church (1903)',
    labelB: 'UChicago Mansueto Library (2011)',
  },
  {
    id: 'I04',
    shortLabel: 'UCLA vs. UCSD Geisel',
    titleEn: 'UC System: UCLA Royce Hall (1929) vs. UCSD Geisel Library (1970)',
    titleZh: '加州大学：UCLA Royce Hall (1929) vs. UCSD Geisel (1970)',
    imageA: `${ICONIC_ROOT}/I04_A.jpg`,
    imageB: `${ICONIC_ROOT}/I04_B.jpg`,
    labelA: 'UCLA Royce Hall (1929)',
    labelB: 'UCSD Geisel Library (1970)',
  },
  {
    id: 'I05',
    shortLabel: 'Columbia vs. NYU',
    titleEn: 'New York City: Columbia Low Library (1897) vs. NYU Bobst Library (1973)',
    titleZh: '纽约：哥大 Low 图书馆 (1897) vs. NYU Bobst (1973)',
    imageA: `${ICONIC_ROOT}/I05_A.jpg`,
    imageB: `${ICONIC_ROOT}/I05_B.jpg`,
    labelA: 'Columbia Low Library (1897)',
    labelB: 'NYU Bobst Library (1973)',
  },
  {
    id: 'I06',
    shortLabel: 'UW vs. Caltech',
    titleEn: 'West Coast: UW Suzzallo Library (1926) vs. Caltech Beckman Auditorium (1964)',
    titleZh: '西海岸：华大 Suzzallo 图书馆 (1926) vs. 加州理工礼堂 (1964)',
    imageA: `${ICONIC_ROOT}/I06_A.jpg`,
    imageB: `${ICONIC_ROOT}/I06_B.jpg`,
    labelA: 'UW Suzzallo Library (1926)',
    labelB: 'Caltech Beckman Auditorium (1964)',
  },
  {
    id: 'I07',
    shortLabel: '1941 FDR vs. 2026 Obama',
    titleEn: 'U.S. Presidential Libraries: 1941 FDR Library vs. 2026 Obama Center',
    titleZh: '总统图书馆：1941 罗斯福 vs. 2026 奥巴马总统中心',
    imageA: `${ICONIC_ROOT}/I07_A.jpg`,
    imageB: `${ICONIC_ROOT}/I07_B.jpg`,
    labelA: 'FDR Presidential Library (1941)',
    labelB: 'Obama Presidential Center (2026)',
  },
];
