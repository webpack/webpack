## tokenizes: tokens

```
open[0,5|1,4] open[5,14|6,13] doctype[14,29|24,28|-1,-1|-1,-1] text[29,34] close[34,44|36,43] close[44,50|46,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="div" name[1,4] content[5,44] startTag[0,5] endTag[44,50]
        childNodes: Element[5,44] name="listing" name[6,13] content[14,34] startTag[5,14] endTag[34,44]
          childNodes: Text[29,34] value="\nkeep"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[14,29]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<div><listing>

keep</listing></div>
```

## prints {"mode":"copy"}: code

```
<div><listing><!DOCTYPE html>
keep</listing></div>
```
