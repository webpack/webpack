## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] open[10,15|11,14] close[15,21|17,20] close[21,27|23,26] close[27,33|29,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="div" name[1,4] content[5,27] startTag[0,5] endTag[27,33]
        childNodes: Element[5,27] name="div" name[6,9] content[10,21] startTag[5,10] endTag[21,27]
          childNodes: Element[10,21] name="div" name[11,14] content[15,15] startTag[10,15] endTag[15,21]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><div><div></div></div></div>
```
