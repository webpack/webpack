## tokenizes: tokens

```
open[0,10|1,9] text[10,13] close[13,24|15,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,24] name="noframes" name[1,9] content[10,13] startTag[0,10] endTag[13,24]
        childNodes: Text[10,13] value="<b>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<noframes><b></noframes>
```
