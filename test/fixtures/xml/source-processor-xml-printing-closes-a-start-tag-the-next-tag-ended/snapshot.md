## tokenizes: tokens

```
open[0,5|1,5] close[5,9|7,8] text[9,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,10] name="text" name[1,5] content[5,10] startTag[0,5]
    childNodes: Text[9,10] value="&"
```

## prints {"xml":true,"mode":"minify"}: code

```
<text>&amp;</text>
```
