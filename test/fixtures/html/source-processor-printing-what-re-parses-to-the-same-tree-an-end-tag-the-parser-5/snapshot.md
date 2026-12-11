## tokenizes: tokens

```
open[0,3|1,2] open[3,9|4,8] open[9,17|10,16] close[17,24|19,23] open[24,30|25,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="b" name[1,2] content[3,30] startTag[0,3]
        childNodes: Element[3,30] name="form" name[4,8] content[9,30] startTag[3,9]
          childNodes: Element[9,30] name="applet" name[10,16] content[17,30] startTag[9,17]
            childNodes: Element[24,30] name="form" name[25,29] content[30,30] startTag[24,30]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[17,24]:unexpected-end-tag warning[30,30]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b><form><applet></form><form>
```
