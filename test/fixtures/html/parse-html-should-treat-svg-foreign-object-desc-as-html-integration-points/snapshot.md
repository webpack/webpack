## tokenizes: tokens

```
open[0,5|1,4] open[5,20|6,19] open[20,25|21,24] text[25,29] close[29,35|31,34] close[35,51|37,50] close[51,57|53,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,57] name="svg" svg name[1,4] content[5,51] startTag[0,5] endTag[51,57]
        childNodes: Element[5,51] name="foreignObject" svg name[6,19] content[20,51] startTag[5,20]
          childNodes: Element[20,35] name="div" name[21,24] content[25,29] startTag[20,25] endTag[29,35]
            childNodes: Text[25,29] value="html"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><foreignObject><div>html</div></foreignObject></svg>
```
