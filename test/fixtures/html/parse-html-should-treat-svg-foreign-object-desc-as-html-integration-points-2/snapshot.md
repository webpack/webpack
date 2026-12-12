## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] open[11,16|12,15] text[16,17] close[17,23|19,22] close[23,30|25,29] close[30,36|32,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="svg" svg name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes: Element[5,30] name="desc" svg name[6,10] content[11,23] startTag[5,11] endTag[23,30]
          childNodes: Element[11,23] name="div" name[12,15] content[16,17] startTag[11,16] endTag[17,23]
            childNodes: Text[16,17] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><desc><div>x</div></desc></svg>
```
