## tokenizes: tokens

```
open[0,5|1,4] text[5,6] close[6,12|8,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,12] name="svg" name[1,4] content[5,6] startTag[0,5] endTag[6,12]
    childNodes: Text[5,6] value=" "
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg> </svg>
```
