## tokenizes: tokens

```
open[0,3|1,2] open[3,7|4,5|5,6]/ close[7,11|9,10] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,11] name="a" name[1,2] content[3,7] startTag[0,3] endTag[7,11]
    childNodes: Element[3,7] name="b" selfClosing name[4,5] content[7,7] startTag[3,7]
```

## prints {"xml":true,"mode":"minify"}: code

```
<a><b/></a>
```
