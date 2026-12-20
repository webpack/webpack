## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] close[8,16|10,15] text[16,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="b" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="x"
      childNodes[1]: Text[16,21] value="after"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,16]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<b>x</b>after
```

## parses {"entry":"tokenize","options":{"fragmentContext":"style"}}: tokens

```
text[0,8] close[8,16|10,15] text[16,21] end=21
```

## prints {"mode":"copy"}: code

```
<b>x</b></style>after
```
