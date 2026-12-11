## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,13] close[13,21|15,20] close[21,27|23,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="svg" svg name[1,4] content[5,21] startTag[0,5] endTag[21,27]
        childNodes: Element[5,21] name="title" svg name[6,11] content[12,13] startTag[5,12] endTag[13,21]
          childNodes: Text[12,13] value="t"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><TITLE>t</TITLE></svg>
```
