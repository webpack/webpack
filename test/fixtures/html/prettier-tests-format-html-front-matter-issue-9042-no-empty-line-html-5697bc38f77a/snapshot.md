## tokenizes: tokens

```
text[0,25] attr[28,32|34,53|33,34|53,54]" open[25,55|26,27] text[55,58] close[58,62|60,61] text[62,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,25] value="---\nlayout: foo\n---\nTest "
      childNodes[1]: Element[25,62] name="a" name[26,27] content[55,58] startTag[25,55] endTag[58,62]
        attributes: Attribute[28,54] name="href" value="https://prettier.io" name[28,32] value[34,53]
        childNodes: Text[55,58] value="abc"
      childNodes[2]: Text[62,64] value=".\n"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-chars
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
