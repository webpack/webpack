## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,22|17,21] text[22,23] close[23,30|25,29] close[30,41|32,40] close[41,48|43,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,16] name="head" name[1,5] content[6,16] startTag[0,6]
      childNodes: Element[6,16] name="noscript" name[7,15] content[16,16] startTag[6,16]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[16,30] name="span" name[17,21] content[22,23] startTag[16,22] endTag[23,30]
        childNodes: Text[22,23] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,22]:unexpected-inhead-noscript-tag warning[30,41]:unexpected-end-tag warning[41,48]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<head><noscript><span>x</span></noscript></head>
```
