## tokenizes: tokens

```
open[0,6|1,5] text[6,7] close[7,14|9,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,14] name="root" name[1,5] content[6,14] startTag[0,6]
    childNodes: Text[6,7] value="x"
```

## prints {"xml":true,"mode":"minify"}: code

```
<root>x</root>
```
