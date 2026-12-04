## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,44|46,53|45,46|53,54]" open[0,56|1,4|54,55]/ end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,56] name="svg" selfClosing name[1,4] content[56,56] startTag[0,56]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,54] name="fill" value="#ff0000" name[40,44] value[46,53]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" fill="#ff0000"/>
```
