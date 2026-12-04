## tokenizes: tokens

```
attr[10,15|17,43|16,17|43,44]" open[0,45|1,9] text[45,49] close[49,60|51,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,60] name="metadata" name[1,9] content[45,49] startTag[0,45] endTag[49,60]
    attributes: Attribute[10,44] name="xmlns" value="http://www.w3.org/2000/svg" name[10,15] value[17,43]
    childNodes: Text[45,49] value="root"
```

## prints {"xml":true,"mode":"minify"}: code

```
<metadata xmlns="http://www.w3.org/2000/svg">root</metadata>
```
