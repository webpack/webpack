## tokenizes: tokens

```
attr[3,4|6,12|5,6|12,13]" attr[14,15|17,21|16,17|21,22]" open[0,24|1,2|22,23]/ end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,24] name="r" selfClosing name[1,2] content[24,24] startTag[0,24]
    attributes[0]: Attribute[3,13] name="a" value="&amp x" name[3,4] value[6,12]
    attributes[1]: Attribute[14,22] name="b" value="&#38" name[14,15] value[17,21]
```

## prints {"mode":"beautify"}: code

```
<r a="&amp x" b="&#38"/>
```

## prints {"mode":"minify"}: code

```
<r a="&amp;amp x" b="&amp;#38"/>
```
