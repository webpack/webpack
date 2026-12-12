## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] open[18,24|19,23] close[24,28|26,27] text[28,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,28] name="p" name[16,17] content[18,24] startTag[15,18] endTag[24,28]
        childNodes: Element[18,24] name="math" mathml name[19,23] content[24,24] startTag[18,24]
      childNodes[1]: Text[28,29] value="a"
```

## parses: errors

```
warning[24,28]:unexpected-html-element-in-foreign-content
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p><math></math></p>a
```

## prints {"mode":"copy"}: code

```
<!doctype html><p><math></p>a
```
