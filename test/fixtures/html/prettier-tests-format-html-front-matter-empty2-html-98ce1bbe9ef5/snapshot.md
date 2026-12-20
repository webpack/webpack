## tokenizes: tokens

```
text[0,9] open[9,14|10,13] text[14,19] close[19,25|21,24] text[25,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,9] value="---\n---\n\n"
      childNodes[1]: Element[9,25] name="div" name[10,13] content[14,19] startTag[9,14] endTag[19,25]
        childNodes: Text[14,19] value="\n---\n"
      childNodes[2]: Text[25,26] value="\n"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
---
---

<div>
---
</div>

```
