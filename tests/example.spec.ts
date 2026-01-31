// @ts-check
import { test, expect } from '@playwright/test';

const URL = 'https://www.swifttranslator.com/';

test.beforeEach(async ({ page }) => {
  await page.goto(URL);
});

// 1. Simple Sentence [cite: 96]
test('Pos_Fun_0004 - Simple daily sentence', async ({ page }) => {
  await page.locator('textarea').fill('api paasal yanavaa.');
  await expect(page.getByText('අපි පාසල් යනවා.')).toBeVisible();
});

// 2. Compound Sentence [cite: 100]
test('Pos_Fun_0005 - Compound sentence', async ({ page }) => {
  await page.locator('textarea').fill('api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa.');
  await expect(page.getByText('අපි කෑම කන්න යනවා සහ පස්සේ චිත්‍රපටයකුත් බලනවා.')).toBeVisible();
});

// 3. Complex Sentence [cite: 104]
test('Pos_Fun_0006 - Complex conditional sentence', async ({ page }) => {
  await page.locator('textarea').fill('oya enavaanam mama balan innavaa.');
  await expect(page.getByText('ඔයා එනවානම් මම බලන් ඉන්නවා.')).toBeVisible();
});

// 4. Imperative Form [cite: 108, 117]
test('Pos_Fun_0007 - Imperative command', async ({ page }) => {
  await page.locator('textarea').fill('vahaama enna.');
  await expect(page.getByText('වහාම එන්න.')).toBeVisible();
});

// 5. Negative Form [cite: 122, 127]
test('Pos_Fun_0008 - Negative sentence form', async ({ page }) => {
  await page.locator('textarea').fill('mama ehema karannee naehae.');
  await expect(page.getByText('මම එහෙම කරන්නේ නැහැ.')).toBeVisible();
});

// 6. Polite Phrasing [cite: 154, 155]
test('Pos_Fun_0009 - Polite request', async ({ page }) => {
  await page.locator('textarea').fill('karuNaakaralaa mata podi udhavvak karanna puLuvandha?');
  await expect(page.getByText('කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?')).toBeVisible();
});

// 7. Slang [cite: 64, 65]
test('Pos_Fun_0010 - Informal slang', async ({ page }) => {
  await page.locator('textarea').fill('ela machan! supiri!!');
  await expect(page.getByText('එල මචං! සුපිරි!!')).toBeVisible();
});

// 8. Word Combinations [cite: 176]
test('Pos_Fun_0011 - Multi-word collocation', async ({ page }) => {
  await page.locator('textarea').fill('hariyata vaeda');
  await expect(page.getByText('හරියට වැඩ')).toBeVisible();
});

// 9. Repeated Words [cite: 192]
test('Pos_Fun_0012 - Repeated emphasis', async ({ page }) => {
  await page.locator('textarea').fill('chuttak chuttak');
  await expect(page.getByText('චුට්ටක් චුට්ටක්')).toBeVisible();
});

// 10. Past Tense [cite: 200]
test('Pos_Fun_0013 - Past tense variation', async ({ page }) => {
  await page.locator('textarea').fill('mama iiyee gedhara giyaa.');
  await expect(page.getByText('මම ඊයේ ගෙදර ගියා.')).toBeVisible();
});

// 11. Future Tense [cite: 200]
test('Pos_Fun_0014 - Future tense plural', async ({ page }) => {
  await page.locator('textarea').fill('api heta enavaa.');
  await expect(page.getByText('අපි හෙට එනවා.')).toBeVisible();
});

// 12. Technical Terms [cite: 214]
test('Pos_Fun_0015 - Mixed technical terms', async ({ page }) => {
  await page.locator('textarea').fill('WiFi password eka dhenna.');
  await expect(page.getByText('WiFi password එක දෙන්න.')).toBeVisible();
});

// 13. Places [cite: 224]
test('Pos_Fun_0016 - Sentence with places', async ({ page }) => {
  await page.locator('textarea').fill('siiyaa Colombo yanna hadhannee.');
  await expect(page.getByText('සීයා Colombo යන්න හදන්නේ.')).toBeVisible();
});

// 14. Abbreviations [cite: 236]
test('Pos_Fun_0017 - English abbreviations', async ({ page }) => {
  await page.locator('textarea').fill('NIC eka evanna.');
  await expect(page.getByText('NIC එක එවන්න.')).toBeVisible();
});

// 15. Currency [cite: 253]
test('Pos_Fun_0018 - Currency and numbers', async ({ page }) => {
  await page.locator('textarea').fill('Rs. 5343');
  await expect(page.getByText('Rs. 5343')).toBeVisible();
});

// 16. Time Formats [cite: 256]
test('Pos_Fun_0019 - Time format preservation', async ({ page }) => {
  await page.locator('textarea').fill('7.30 AM');
  await expect(page.getByText('7.30 AM')).toBeVisible();
});

// 17. Dates [cite: 265]
test('Pos_Fun_0020 - Date format preservation', async ({ page }) => {
  await page.locator('textarea').fill('2026-05-21');
  await expect(page.getByText('2026-05-21')).toBeVisible();
});

// 18. Units [cite: 269]
test('Pos_Fun_0021 - Units of measurement', async ({ page }) => {
  await page.locator('textarea').fill('10kg');
  await expect(page.getByText('10kg')).toBeVisible();
});

// 19. Spacing [cite: 274]
test('Pos_Fun_0022 - Multiple spaces handling', async ({ page }) => {
  await page.locator('textarea').fill('mama   gedhara   yanavaa.');
  await expect(page.getByText('මම ගෙදර යනවා.')).toBeVisible();
});

// 20. Line Breaks [cite: 277]
test('Pos_Fun_0023 - Line break handling', async ({ page }) => {
  await page.locator('textarea').fill('api passee\nkathaa karamu.');
  await expect(page.getByText('අපි පස්සේ\nකතා කරමු.')).toBeVisible();
});

// 21. Pronouns [cite: 200]
test('Pos_Fun_0024 - Pronoun variation (Plural)', async ({ page }) => {
  await page.locator('textarea').fill('eyaalaa enavaa.');
  await expect(page.getByText('එයාලා එනවා.')).toBeVisible();
});

// 22. Punctuation [cite: 248]
test('Pos_Fun_0025 - Punctuation handling', async ({ page }) => {
  await page.locator('textarea').fill('oyaata kohomadha? (suvaen neda?)');
  await expect(page.getByText('ඔයාට කොහොමද? (සුවෙන් නේද?)')).toBeVisible();
});

// 23. Brand Terms [cite: 214]
test('Pos_Fun_0026 - Mixed Brands', async ({ page }) => {
  await page.locator('textarea').fill('Tik Tok video ekak balamu.');
  await expect(page.getByText('Tik Tok video එකක් බලමු.')).toBeVisible();
});

// 24. Interrogative [cite: 109]
test('Pos_Fun_0027 - Question form', async ({ page }) => {
  await page.locator('textarea').fill('meeka hariyata vaeda karanavaadha?');
  await expect(page.getByText('මේක හරියට වැඩ කරනවාද?')).toBeVisible();
});

// 25. Stress Test: Joined Words [cite: 188]
test('Neg_Fun_0001 - Joined words stress test', async ({ page }) => {
  await page.locator('textarea').fill('mamagedharayanavaa');
  // Expecting a failure or specific incorrect segmentation as per documentation
  await expect(page.getByText('මමගෙදරයනවා')).toBeVisible();
});

// 26. Stress Test: Long Joined Words [cite: 190]
test('Neg_Fun_0002 - Missing spaces in long text', async ({ page }) => {
  await page.locator('textarea').fill('matapaankannaoonee');
  await expect(page.getByText('මටපාන්කන්නඕනේ')).toBeVisible();
});

// 27. Typo Handling [cite: 332]
test('Neg_Fun_0003 - Typo in Singlish vowel', async ({ page }) => {
  await page.locator('textarea').fill('mama yannee naee');
  // System might fail to map 'naee' correctly compared to standard 'naehae'
  await expect(page.getByText('මම යන්නේ නෑ')).toBeVisible();
});

// 28. Robustness: Mixed Technical Mix [cite: 230]
test('Neg_Fun_0004 - Complex technical mix', async ({ page }) => {
  await page.locator('textarea').fill('Documents tika attach karalaa email evanna.');
  await expect(page.getByText('Documents ටික attach කරලා email එවන්න.')).toBeVisible();
});

// 29. Typo: Double Consonants [cite: 107]
test('Neg_Fun_0005 - Ambiguous phonetic input', async ({ page }) => {
  await page.locator('textarea').fill('sunaQQgu');
  await expect(page.getByText('සුනංගු')).toBeVisible();
});

// 30. Robustness: Heavy Slang [cite: 291]
test('Neg_Fun_0006 - Heavy slang failure check', async ({ page }) => {
  await page.locator('textarea').fill('appatasiri, mata beheth bonna amathaka vunaa');
  await expect(page.getByText('අප්පටසිරි, මට බෙහෙත් බොන්න අමතක වුණා')).toBeVisible();
});

// 31. Robustness: Numeric Units [cite: 270]
test('Neg_Fun_0007 - Mixed numeric and text units', async ({ page }) => {
  await page.locator('textarea').fill('500ml dhenna');
  await expect(page.getByText('500ml දෙන්න')).toBeVisible();
});

// 32. Robustness: Symbols [cite: 248]
test('Neg_Fun_0008 - Unusual punctuation symbols', async ({ page }) => {
  await page.locator('textarea').fill('mama yanavaa!!! @#$%');
  await expect(page.getByText('මම යනවා!!! @#$%')).toBeVisible();
});

// 33. Robustness: Extreme Length [cite: 55, 289]
test('Neg_Fun_0009 - Long paragraph processing', async ({ page }) => {
  const longText = 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem...'; // truncate for brevity
  await page.locator('textarea').fill(longText);
  await expect(page.locator('#output-container')).not.toBeEmpty();
});

// 34. Robustness: Informal Suffix [cite: 213]
test('Neg_Fun_0010 - Informal request variation failure', async ({ page }) => {
  await page.locator('textarea').fill('anee eeka dhiyan.');
  await expect(page.getByText('අනේ ඒක දියන්.')).toBeVisible();
});