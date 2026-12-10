## tokenizes: tokens

```
open[0,6|1,5] text[6,18] close[18,25|20,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,25] name="root" name[1,5] content[6,18] startTag[0,6] endTag[18,25]
    childNodes: Text[6,18] value="J&#X4A;"
```

## prints {"mode":"beautify"}: code

```
<root>&#x4A;&#X4A;</root>
```

## prints {"mode":"minify"}: code

```
<root>J&amp;#X4A;</root>
```
