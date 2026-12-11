## tokenizes: tokens

```
open[0,5|1,4] text[5,8] close[8,14|10,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="xmp" name[1,4] content[5,8] startTag[0,5] endTag[8,14]
        childNodes: Text[5,8] value="<b>"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<xmp><b></xmp>
```
