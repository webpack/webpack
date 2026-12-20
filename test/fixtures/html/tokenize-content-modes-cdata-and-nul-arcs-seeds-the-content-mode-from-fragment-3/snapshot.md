## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] close[8,17|10,16] text[17,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="b" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="x"
      childNodes[1]: Text[17,22] value="after"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,17]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<b>x</b>after
```

## parses {"entry":"tokenize","options":{"fragmentContext":"script"}}: tokens

```
text[0,8] close[8,17|10,16] text[17,22] end=22
```

## prints {"mode":"copy"}: code

```
<b>x</b></script>after
```
