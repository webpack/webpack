## tokenizes: tokens

```
warning[0,0]:unexpected-null-character open[0,3|1,2] text[3,32] close[32,36|34,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,36] name="r" name[1,2] content[3,32] startTag[0,3] endTag[32,36]
    childNodes: Text[3,32] value="��😀�a�b"
```

## parses: errors

```
warning[0,0]:unexpected-null-character
```

## prints {"xml":true,"mode":"minify"}: code

```
<r>��😀�a�b</r>
```
