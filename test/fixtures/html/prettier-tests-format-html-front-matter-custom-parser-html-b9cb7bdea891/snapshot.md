## tokenizes: tokens

```
text[0,51] open[51,55|52,54] text[55,70] close[70,75|72,74] text[75,76] end=76
```

## parses: tree

```
Document[0,76]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,51] value="---mycustomparser\n  \ntitle: Hello\nslug: home\n\n---\n\n"
      childNodes[1]: Element[51,75] name="h1" name[52,54] content[55,70] startTag[51,55] endTag[70,75]
        childNodes: Text[55,70] value="\n  Hello world!"
      childNodes[2]: Text[75,76] value="\n"
```

## parses: errors

```
warning[0,51]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
---mycustomparser
  
title: Hello
slug: home

---

<h1>
  Hello world!</h1>

```
