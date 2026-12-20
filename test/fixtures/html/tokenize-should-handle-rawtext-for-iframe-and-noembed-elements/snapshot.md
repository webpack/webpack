## tokenizes: tokens

```
open[0,8|1,7] text[8,24] close[24,33|26,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="iframe" name[1,7] content[8,24] startTag[0,8] endTag[24,33]
        childNodes: Text[8,24] value="<b>not a tag</b>"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe><b>not a tag</b></iframe>
```
