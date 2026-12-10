## tokenizes: tokens

```
open[0,6|1,5] open[6,10|7,9] open[10,18|11,16|16,17]/ close[18,23|20,22] open[23,28|24,27] close[28,34|30,33] close[34,41|36,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,41] name="root" name[1,5] content[6,34] startTag[0,6] endTag[34,41]
    childNodes[0]: Element[6,23] name="br" name[7,9] content[10,18] startTag[6,10] endTag[18,23]
      childNodes: Element[10,18] name="child" selfClosing name[11,16] content[18,18] startTag[10,18]
    childNodes[1]: Element[23,34] name="img" name[24,27] content[28,28] startTag[23,28] endTag[28,34]
```

## prints {"mode":"beautify"}: code

```
<root><br><child/></br><img></img></root>
```

## prints {"mode":"minify"}: code

```
<root><br><child/></br><img/></root>
```
