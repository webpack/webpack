## tokenizes: tokens

```
text[0,26] attr[29,33|35,54|34,35|54,55]" open[26,56|27,28] text[56,59] close[59,63|61,62] text[63,65] end=65
```

## parses: tree

```
Document[0,65]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,26] value="---\nlayout: foo\n---\n\nTest "
      childNodes[1]: Element[26,63] name="a" name[27,28] content[56,59] startTag[26,56] endTag[59,63]
        attributes: Attribute[29,55] name="href" value="https://prettier.io" name[29,33] value[35,54]
        childNodes: Text[56,59] value="abc"
      childNodes[2]: Text[63,65] value=".\n"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
---
layout: foo
---

Test <a href="https://prettier.io">abc</a>.

```

## prints {"mode":"minify"}: code

```
---
layout: foo
---

Test <a href=https://prettier.io>abc</a>.

```

## prints {"mode":"copy"}: code

```
---
layout: foo
---

Test <a
href="https://prettier.io">abc</a>.

```
