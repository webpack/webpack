## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] close[7,18|9,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,7] name="b" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[7,18]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<b></b>
```

## parses {"entry":"tokenize","options":{"fragmentContext":"textarea"}}: tokens

```
text[0,7] close[7,18|9,17] end=18
```

## prints {"mode":"copy"}: code

```
<b></b></textarea>
```
