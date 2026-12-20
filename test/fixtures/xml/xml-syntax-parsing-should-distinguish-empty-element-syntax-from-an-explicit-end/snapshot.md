## tokenizes: tokens

```
open[0,6|1,5] open[6,14|7,12|12,13]/ open[14,22|15,21] close[22,31|24,30] close[31,38|33,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,38] name="root" name[1,5] content[6,31] startTag[0,6] endTag[31,38]
    childNodes[0]: Element[6,14] name="empty" selfClosing name[7,12] content[14,14] startTag[6,14]
    childNodes[1]: Element[14,31] name="paired" name[15,21] content[22,22] startTag[14,22] endTag[22,31]
```

## prints {"mode":"beautify"}: code

```
<root><empty/><paired></paired></root>
```

## prints {"mode":"minify"}: code

```
<root><empty/><paired/></root>
```
