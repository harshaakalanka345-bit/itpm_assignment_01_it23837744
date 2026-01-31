// @ts-check
import { test, expect } from '@playwright/test';

const URL = 'https://www.swifttranslator.com/';

test.beforeEach(async ({ page }) => {
  await page.goto(URL);
});

// 1. Simple Sentence [cite: 96]
test('Pos_Fun_0001 - Simple daily sentence', async ({ page }) => {
  await page.locator('textarea').fill('nimaali adha panthi yanavaa.');
  await expect(page.getByText('නිමාලි අද පන්ති යනවා.')).toBeVisible();
});

// 2. Compound Sentence [cite: 100]
test('Pos_Fun_0002 - Compound sentence', async ({ page }) => {
  await page.locator('textarea').fill('mama kadee yanavaa saha badu gannavaa.');
  await expect(page.getByText('මම කඩේ යනවා සහ බඩු ගන්නවා.')).toBeVisible();
});

// 3. Complex Sentence [cite: 104]
test('Pos_Fun_0003 - Complex conditional sentence', async ({ page }) => {
  await page.locator('textarea').fill('vaessa nisaa mama gedhara hitiyaa.');
  await expect(page.getByText('වැස්ස නිසා මම ගෙදර හිටියා.')).toBeVisible();
});

// 4. Imperative Form [cite: 108, 117]
test('Pos_Fun_0004 - Imperative command', async ({ page }) => {
  await page.locator('textarea').fill('poth tika measaya uda thiyanna.');
  await expect(page.getByText('පොත් ටික මේසය උඩ තියන්න.')).toBeVisible();
});

// 5. Negative Form [cite: 122, 127]
test('Pos_Fun_0005 - Negative sentence form', async ({ page }) => {
  await page.locator('textarea').fill('api adha kanne naehae.');
  await expect(page.getByText('අපි අද කන්නෙ නැහැ.')).toBeVisible();
});

// 6. Polite Phrasing [cite: 154, 155]
test('Pos_Fun_0006 - Polite request', async ({ page }) => {
  await page.locator('textarea').fill('karunaakarala mata paeena dhenna puLuvandha?');
  await expect(page.getByText('කරුනාකරල මට පෑන දෙන්න පුළුවන්ද?')).toBeVisible();
});

// 7. Slang [cite: 64, 65]
test('Pos_Fun_0007 - Informal slang', async ({ page }) => {
  await page.locator('textarea').fill('patta machaQQ eeka!.');
  await expect(page.getByText('පට්ට මචං ඒක!.')).toBeVisible();
});

// 8. Word Combinations [cite: 176]
test('Pos_Fun_0008 - Multi-word collocation', async ({ page }) => {
  await page.locator('textarea').fill('vathura bonna');
  await expect(page.getByText('වතුර බොන්න')).toBeVisible();
});

// 9. Repeated Words [cite: 192]
test('Pos_Fun_0009 - Repeated emphasis', async ({ page }) => {
  await page.locator('textarea').fill('balanna balanna');
  await expect(page.getByText('බලන්න බලන්න')).toBeVisible();
});

// 10. Past Tense [cite: 200]
test('Pos_Fun_0010 - Past tense variation', async ({ page }) => {
  await page.locator('textarea').fill('api giya sathiyee nuvara giyaa.');
  await expect(page.getByText('අපි ගිය සතියේ නුවර ගියා.')).toBeVisible();
});

// 11. Future Tense [cite: 200]
test('Pos_Fun_0011 - Future tense plural', async ({ page }) => {
  await page.locator('textarea').fill('api heta trip ekak yanavaa');
  await expect(page.getByText('අපි හෙට trip එකක් යනවා')).toBeVisible();
});

// 12. Technical Terms [cite: 214]
test('Pos_Fun_0012 - Mixed technical terms', async ({ page }) => {
  await page.locator('textarea').fill('magee laptop eka vaeda naee.');
  await expect(page.getByText('මගේ laptop එක වැඩ නෑ.')).toBeVisible();
});

// 13. Places [cite: 224]
test('Pos_Fun_0013 - Sentence with places', async ({ page }) => {
  await page.locator('textarea').fill('Galle yamu api.');
  await expect(page.getByText('Galle යමු අපි.')).toBeVisible();
});

// 14. Abbreviations [cite: 236]
test('Pos_Fun_0014 - English abbreviations', async ({ page }) => {
  await page.locator('textarea').fill('NIC eka evanna.');
  await expect(page.getByText('NIC එක එවන්න.')).toBeVisible();
});

// 15. Currency [cite: 253]
test('Pos_Fun_0015 - Currency and numbers', async ({ page }) => {
  await page.locator('textarea').fill('Rs. 5343');
  await expect(page.getByText('Rs. 5343')).toBeVisible();
});

// 16. Time Formats [cite: 256]
test('Pos_Fun_0016 - Time format preservation', async ({ page }) => {
  await page.locator('textarea').fill('7.30 AM ta patan gannavaa');
  await expect(page.getByText('7.30 AM ට පටන් ගන්නවා')).toBeVisible();
});

// 17. Dates [cite: 265]
test('Pos_Fun_0017 - Date format preservation', async ({ page }) => {
  await page.locator('textarea').fill('adha 2026-01-31');
  await expect(page.getByText('අද 2026-01-31')).toBeVisible();
});

// 18. Units [cite: 269]
test('Pos_Fun_0018 - Units of measurement', async ({ page }) => {
  await page.locator('textarea').fill('haal 10kg k thiyenavaa');
  await expect(page.getByText('හාල් 10kg ක් තියෙනවා')).toBeVisible();
});

// 19. Spacing [cite: 274]
test('Pos_Fun_0019 - Multiple spaces handling', async ({ page }) => {
  await page.locator('textarea').fill('oyaa    kohedha    yannee?');
  await expect(page.getByText('ඔයා    කොහෙද    යන්නේ?')).toBeVisible();
});

// 20. Pronouns [cite: 200]
test('Pos_Fun_0020 - Pronoun variation (Plural)', async ({ page }) => {
  await page.locator('textarea').fill('eyaa dhaen ennee naee.');
  await expect(page.getByText('එයා දැන් එන්නේ නෑ.')).toBeVisible();
});

// 21. Punctuation [cite: 248]
test('Neg_Fun_0021 - Punctuation handling', async ({ page }) => {
  await page.locator('textarea').fill('oyaata kohomadha? (suven neadha?)');
  await expect(page.getByText('ඔයාට කොහොමද? (සුවෙන් නේද?)')).toBeVisible();
});

// 22. Interrogative [cite: 109]
test('Pos_Fun_0022 - Question form', async ({ page }) => {
  await page.locator('textarea').fill('puluvan neadha eeka evanna?');
  await expect(page.getByText('පුලුවන් නේද ඒක එවන්න?')).toBeVisible();
});

// 23. Stress Test: Joined Words [cite: 188]
test('Pos_Fun_0023 - Joined words stress test', async ({ page }) => {
  await page.locator('textarea').fill('apihetapansalyamu');
  await expect(page.getByText('අපිහෙටපන්සල්යමු')).toBeVisible();
});

// 24. Mixed English technical
test('Pos_Fun_0024 - Complex technical formatting', async ({ page }) => {
  await page.locator('textarea').fill('Hard-drive eka format karanna.');
  await expect(page.getByText('Hard-drive එක format කරන්න.')).toBeVisible();
});

// 25. Line Breaks [cite: 277]
test('Pos_Fun_0025 - Line break handling', async ({ page }) => {
  await page.locator('textarea').fill('suba udhaeesanak.\napi yamu.');
  await expect(page.getByText('සුබ උදෑසනක්.\nඅපි යමු.')).toBeVisible();
});

// 26. Stress Test: Segmented Words
test('Neg_Fun_0001 - No spacing stress', async ({ page }) => {
  await page.locator('textarea').fill('apihetapansalyamu');
  await expect(page.getByText('අපි හෙට පන්සල් යමු')).toBeVisible();
});

// 27. Typo Robustness
test('Neg_Fun_0002 - Vowel typo', async ({ page }) => {
  await page.locator('textarea').fill('mama panti yanavaaa');
  await expect(page.getByText('මම පන්ති යනවා')).toBeVisible();
});

// 28. Phrasal Pattern Robustness
test('Neg_Fun_0003 - Unusual phonetics', async ({ page }) => {
  await page.locator('textarea').fill('shaaaa lassanayi');
  await expect(page.getByText('ෂා ලස්සනයි')).toBeVisible();
});

// 29. Missing Spaces
test('Neg_Fun_0004 - Joined verbs', async ({ page }) => {
  await page.locator('textarea').fill('badugannaapiyamu');
  await expect(page.getByText('බඩුගන්නඅපියමු')).toBeVisible();
});

// 30. Slang robustness
test('Neg_Fun_0005 - Informal suffix check', async ({ page }) => {
  await page.locator('textarea').fill('eka dhipanko banz');
  await expect(page.getByText('ඒක දීපන්කෝ banz')).toBeVisible();
});

// 31. Mixed Units
test('Neg_Fun_0006 - Unrecognized units', async ({ page }) => {
  await page.locator('textarea').fill('100sqft loku vaedii.');
  await expect(page.getByText('100sqft ලොකු වැඩියි.')).toBeVisible();
});

// 32. Symbols
test('Neg_Fun_0007 - Numeric/Symbol mix', async ({ page }) => {
  await page.locator('textarea').fill('mama ada panti enne na');
  await expect(page.getByText('මම අද පන්ති එන්නේ නෑ')).toBeVisible();
});

// 33. Informal command failure
test('Neg_Fun_0008 - Rough informal request', async ({ page }) => {
  await page.locator('textarea').fill('ooka dhiyan koo');
  await expect(page.getByText('ඕක දියන් කෝ.')).toBeVisible();
});

// 34. Brand Terms [cite: 214]
test('Neg_Fun_0009 - Mixed Brands', async ({ page }) => {
  await page.locator('textarea').fill('Tik Tok video ekak balamu.');
  await expect(page.getByText('Tik Tok video එකක් බලමු.')).toBeVisible();
});

// 35. long word
test('Neg_Fun_0010 - long word', async ({ page }) => {
  await page.locator('textarea').fill('aaaaaaa');
  await expect(page.getByText('අඅඅඅඅඅඅ')).toBeVisible();
});

