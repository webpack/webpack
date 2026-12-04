## tokenizes: tokens

```
open[0,6|1,5] text[6,22] close[22,29|24,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,29] name="root" name[1,5] content[6,22] startTag[0,6] endTag[22,29]
    childNodes: Text[6,22] value="&nbsp;&AMP;&"
```

## prints {"xml":true,"mode":"minify"}: code

```
<root>&nbsp;&AMP;&amp;</root>
```
