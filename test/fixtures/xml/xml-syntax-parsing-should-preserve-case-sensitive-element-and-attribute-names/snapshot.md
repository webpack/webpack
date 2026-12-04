## tokenizes: tokens

```
attr[6,8|10,15|9,10|15,16]" attr[17,19|21,26|20,21|26,27]" open[0,28|1,5] open[28,36|29,34|34,35]/ close[36,43|38,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,43] name="Root" name[1,5] content[28,36] startTag[0,28] endTag[36,43]
    attributes[0]: Attribute[6,16] name="ID" value="upper" name[6,8] value[10,15]
    attributes[1]: Attribute[17,27] name="id" value="lower" name[17,19] value[21,26]
    childNodes: Element[28,36] name="Child" selfClosing name[29,34] content[36,36] startTag[28,36]
```

## prints {"xml":true,"mode":"minify"}: code

```
<Root ID="upper" id="lower"><Child/></Root>
```
