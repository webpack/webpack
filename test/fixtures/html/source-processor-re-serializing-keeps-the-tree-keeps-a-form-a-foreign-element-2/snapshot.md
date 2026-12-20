## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] open[11,17|12,16] close[17,24|19,23] close[24,30|26,29] close[30,37|32,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
        childNodes: Element[6,30] name="svg" svg name[7,10] content[11,24] startTag[6,11] endTag[24,30]
          childNodes: Element[11,24] name="form" svg name[12,16] content[17,17] startTag[11,17] endTag[17,24]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<form><svg><form></form></svg></form>
```
