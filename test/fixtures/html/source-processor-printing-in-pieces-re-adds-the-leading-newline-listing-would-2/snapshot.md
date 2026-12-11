## tokenizes: tokens

```
open[0,5|1,4] open[5,14|6,13] text[14,15] close[15,25|17,24] close[25,31|27,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="div" name[1,4] content[5,25] startTag[0,5] endTag[25,31]
        childNodes: Element[5,25] name="listing" name[6,13] content[14,15] startTag[5,14] endTag[15,25]
          childNodes: Text[14,15] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><listing>x</listing></div>
```
