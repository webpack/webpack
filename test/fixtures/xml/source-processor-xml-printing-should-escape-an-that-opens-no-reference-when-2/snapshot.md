## tokenizes: tokens

```
open[0,3|1,2] text[3,8] close[8,12|10,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,12] name="r" name[1,2] content[3,8] startTag[0,3] endTag[8,12]
    childNodes: Text[3,8] value="a & b"
```

## prints {"mode":"beautify"}: code

```
<r>a & b</r>
```

## prints {"mode":"minify"}: code

```
<r>a &amp; b</r>
```
