## tokenizes: tokens

```
open[0,3|1,2] text[3,15] close[15,19|17,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,19] name="r" name[1,2] content[3,15] startTag[0,3] endTag[15,19]
    childNodes: Text[3,15] value="&é-1.x;&_:y;"
```

## prints {"xml":true,"mode":"minify"}: code

```
<r>&é-1.x;&_:y;</r>
```
