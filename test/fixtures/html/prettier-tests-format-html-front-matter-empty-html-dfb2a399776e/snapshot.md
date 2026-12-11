## tokenizes: tokens

```
text[0,9] open[9,13|10,12] text[13,28] close[28,33|30,32] text[33,34] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,9] value="---\n---\n\n"
      childNodes[1]: Element[9,33] name="h1" name[10,12] content[13,28] startTag[9,13] endTag[28,33]
        childNodes: Text[13,28] value="\n  Hello world!"
      childNodes[2]: Text[33,34] value="\n"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
---
---

<h1>
  Hello world!</h1>

```
