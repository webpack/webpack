## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" open[0,9|1,2] open[9,12|10,11] open[12,17|13,17] close[17,21|19,20] text[21,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,21] name="c" name[1,2] content[9,17] startTag[0,9] endTag[17,21]
    attributes: Attribute[3,8] name="x" value="1" name[3,4] value[6,7]
    childNodes: Element[9,17] name="a" name[10,11] content[12,17] startTag[9,12]
```

## prints {"mode":"beautify"}: code

```
<c x="1"><a></a></c>
```

## prints {"mode":"minify"}: code

```
<c x="1"><a/></c>
```

## prints {"mode":"copy"}: code

```
<c x="1"><a><text</c>

```
