# dsh-primer

DeepSeek Harness प्लगइन विकास ज्ञानकोष एक ऑन-डिमांड एजेंट स्किल के रूप में पैक किया गया—जिसमें आधिकारिक दस्तावेज़ों का शब्दशः मिरर, संस्करण-संगतता मैट्रिक्स, माइग्रेशन सीम और सत्यापित समस्याएँ शामिल हैं—साथ में शून्य-निर्भरता वाली `dsh-plugin-dev new / check / verify / seams / compat` CLI भी है।

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#संगतता) [![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md) · [कॉन्फ़िगरेशन](docs/configuration.md) · [प्लगइन परिवार](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **4,598** (2026-11-01 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-primer); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## अवलोकन

`dsh-primer` प्लगइन कोड लिखने से पहले लक्ष्य DeepSeek Harness होस्ट संस्करण की पुष्टि करने में एजेंटों का मार्गदर्शन करता है, और पुरानी स्मृति के बजाय सत्यापित दस्तावेज़ों पर प्रत्येक API कॉल को आधारित करता है। यह आधिकारिक दस्तावेज़ों के मिरर, संस्करण-संगतता लेजर, माइग्रेशन सीम और स्रोत-सत्यापित समस्याओं को ऑन-डिमांड एजेंट स्किल के साथ-साथ स्कैफ़ोल्डिंग और स्टैटिक जाँच के लिए ज़ीरो-डिपेंडेंसी CLI के रूप में पैक करता है।

कम्युनिटी प्लगइन, DeepSeek से संबद्ध नहीं। आधिकारिक रिपॉजिटरी: [PerryLink/dsh-primer](https://github.com/PerryLink/dsh-primer)।

## त्वरित शुरुआत

1. अपने लक्ष्य DeepSeek Harness प्रोफ़ाइल में प्लगइन इंस्टॉल करें:

```sh
dsh plugin --profile <name> add dsh-primer
```

2. प्रोफ़ाइल को पुनः प्रारंभ करें ताकि होस्ट `cordis.patch.yml` लोड करे और `dsh-primer` स्किल पंजीकृत करे।
3. चैट में एजेंट से DSH प्लगइन बनाने या माइग्रेट करने के लिए कहें, या सीधे बंडल की गई CLI चलाएँ:

```sh
npx dsh-primer compat
npx dsh-primer check .
```

## मुख्य क्षमताएँ

- **ऑन-डिमांड एजेंट स्किल**: कॉल किए जाने तक सेशन कैटलॉग में केवल `name` और `description` रखती है, फिर आवश्यकतानुसार `SKILL.md`, `guide/` और `references/` लोड करती है।
- **आधिकारिक दस्तावेज़ और संस्करण लेजर**: आधिकारिक दस्तावेज़ों और प्रीसेट स्किल्स का शब्दशः मिरर, संगतता मैट्रिक्स और क्रॉस-वर्जन माइग्रेशन सीम शामिल हैं।
- **ज़ीरो-डिपेंडेंसी CLI**: `new`, `check`, `verify`, `seams` और `compat` को कवर करने वाले `dsh-primer` और `dsh-plugin-dev` बाइनरी प्रदान करती है।
- **स्व-निहित पैक सत्यापन**: ऑफ़लाइन इंस्टॉलेशन के लिए बिल्ड आर्टिफैक्ट और पैकेज सामग्री का ऑडिट करने हेतु `verify` शामिल है।

## कार्यप्रणाली

![dsh-primer architecture and on-demand loading flow](docs/assets/dsh-primer-flow-v5-light.svg)

प्रोफ़ाइल स्टार्टअप पर `cordis.patch.yml` एक हल्की कैटलॉग प्रविष्टि के साथ `dsh-primer` सेवा पंजीकृत करता है। जब कोई एजेंट प्लगइन लेखन, माइग्रेशन या डिबगिंग शुरू करता है, तो `ctx.skills.get('dsh-primer')` `SkillDefinition` को हल करता है और आवश्यकतानुसार `SKILL.md` के साथ बंडल की गई `guide/` और `references/official-docs/` फ़ाइलें पढ़ता है। बंडल की गई CLI बिना किसी रनटाइम निर्भरता के वही स्थानीय फ़ाइलें पढ़ती है।

## कमांड, टूल्स और UI

| प्रविष्टि | प्रकार | विवरण |
|---|---|---|
| `dsh-primer` | एजेंट स्किल | `ctx.skills.get('dsh-primer')` द्वारा हल किया गया ऑन-डिमांड प्लगइन विकास ज्ञानकोष |
| `dsh-primer new <dir>` | CLI | किसी विशिष्ट DSH संस्करण के लिए नए प्लगइन की संरचना तैयार करें |
| `dsh-primer check [dir]` | CLI | प्लगइन रिपॉजिटरी पर स्टैटिक स्पेक और संगतता जाँच चलाएँ |
| `dsh-primer verify [dir]` | CLI | पैक किए गए आर्टिफैक्ट और स्व-निहितता सत्यापित करें |
| `dsh-primer seams` / `compat` | CLI | क्रॉस-वर्जन माइग्रेशन सीम और संगतता मैट्रिक्स देखें |

## कॉन्फ़िगरेशन

`dsh-primer` को किसी प्रोफ़ाइल कॉन्फ़िगरेशन कुंजी की आवश्यकता नहीं है और जोड़ते ही काम करता है। CLI सबकमांड और जीवनचक्र विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **अनुमतियाँ**: केवल `filesystem:read` घोषित करता है, जो बंडल की गई `SKILL.md`, `guide/`, `references/` और `data/` फ़ाइलों को पढ़ने तक सीमित है।
- **ऑफ़लाइन संचालन**: स्किल लोडिंग और CLI जाँच बिना किसी बाहरी नेटवर्क कॉल या टेलीमेट्री के स्थानीय रूप से चलती हैं।
- **बाइनरी सह-अस्तित्व**: यह पैकेज `dsh-plugin-dev` पंजीकृत करता है; एकीकृत डिस्पैचर पैकेज `dsh-plugin-dev` छोटा कमांड `dsh-dev` उजागर करता है, इसलिए दोनों साथ रहते हैं।
- **संस्करण अद्यतनता**: मिरर और लेजर नवीनतम सत्यापित होस्ट रिलीज़ (`dsh-v0.4.0-rc.1`) को दर्शाते हैं; नए रिलीज़ के लिए `dsh-primer` अपग्रेड करें।

## संगतता

| आवश्यकता | समर्थित सीमा |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| एकीकरण प्रोटोकॉल | `harness-profile` (`cordis.patch.yml`) |
| जीवनचक्र | `activation: restart-profile` · `dispose: supported` |

## विस्तार और उन्नत उपयोग

- **अपग्रेड गाइड जनरेशन**: लेजर से संस्करण अपग्रेड गाइड पुनः बनाने और सत्यापित करने के लिए `pnpm run gen:guides` और `pnpm run check:guides` चलाएँ।
- **ड्रिफ़्ट जाँच**: दस्तावेज़ मिरर और इंडेक्स सिंक रखने के लिए CI में `pnpm run check:facts`, `pnpm run check:drift` और `pnpm run check:llms` चलाएँ।
- **पुनः प्रयोज्य टेम्पलेट्स**: आंतरिक टीम प्लगइन स्कैफ़ोल्ड बनाते समय बंडल किए गए `templates/` और `guide/` का पुनः उपयोग करें।

## सामान्य प्रश्न

**क्या `dsh-primer` इंस्टॉल करने से सामान्य चैट में टोकन उपयोग बढ़ता है?**
नहीं। सेशन स्किल कैटलॉग में केवल `name` और `description` दिखते हैं; पूरा `SKILL.md` और संदर्भ गाइड केवल स्किल ट्रिगर होने पर लोड होते हैं।

**`dsh-primer` और `dsh-plugin-dev` (`dsh-dev`) में क्या अंतर है?**
`dsh-primer` ऑन-डिमांड एजेंट ज्ञानकोष स्किल और बंडल बेसलाइन जाँच पर केंद्रित है, जबकि `dsh-plugin-dev` (`dsh-dev`) स्कैफ़ोल्डिंग, स्मोक टेस्टिंग और सबमिशन जाँच के लिए एकीकृत डेवलपर CLI डिस्पैचर है।

**क्या यह ऑफ़लाइन काम करता है?**
हाँ। सभी आधिकारिक दस्तावेज़ मिरर, सीम लेजर और टेम्पलेट्स npm पैकेज के अंदर शामिल हैं।

## इकोसिस्टम और इंटरऑपरेबिलिटी

`dsh-primer` [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev), [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold) और [dsh-clinic](https://github.com/PerryLink/dsh-clinic) के साथ PerryLink प्लगइन डेवलपर टूलचेन की ज्ञान नींव का काम करता है। संपूर्ण 99-प्लगइन कैटलॉग के लिए [docs/family.md](docs/family.md) देखें।

## विकास और लाइसेंस

```sh
pnpm install
pnpm run build
pnpm run check
pnpm run check:readmes
```

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त। समस्याएँ [GitHub Issues](https://github.com/PerryLink/dsh-primer/issues) पर रिपोर्ट करें।

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-primer](https://github.com/PerryLink/dsh-primer)
<!-- /automd:footer -->
