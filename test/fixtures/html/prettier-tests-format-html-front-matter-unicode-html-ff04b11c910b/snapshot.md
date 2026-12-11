## tokenizes: tokens

```
text[0,30] comment[30,56|34,53|30,34]<!-- text[56,57] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,30] value="---\ntitle: \"ABC 漢字 🇯🇵\"\n---\n\n"
      childNodes[1]: Comment[30,56] value=" this is a comment "
      childNodes[2]: Text[56,57] value="\n"
```

## parses: errors

```
warning[0,30]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
---
title: "ABC 漢字 🇯🇵"
---

<!-- this is a comment -->

```

## prints {"mode":"minify"}: code

```
---
title: "ABC 漢字 🇯🇵"
---



```
