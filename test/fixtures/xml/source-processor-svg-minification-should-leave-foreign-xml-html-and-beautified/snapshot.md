## tokenizes: tokens

```
attr[5,10|12,23|11,12|23,24]" open[0,25|1,4] attr[31,35|37,44|36,37|44,45]" attr[46,47|49,57|48,49|57,58]" attr[59,68|70,80|69,70|80,81]" open[25,83|26,30|81,82]/ open[83,87|84,85|85,86]/ close[87,93|89,92] end=93
```

## parses: tree

```
Document[0,93]
  childNodes: Element[0,93] name="svg" name[1,4] content[25,87] startTag[0,25] endTag[87,93]
    attributes: Attribute[5,24] name="xmlns" value="urn:foreign" name[5,10] value[12,23]
    childNodes[0]: Element[25,83] name="path" selfClosing name[26,30] content[83,83] startTag[25,83]
      attributes[0]: Attribute[31,45] name="fill" value="#ff0000" name[31,35] value[37,44]
      attributes[1]: Attribute[46,58] name="d" value="M000 000" name[46,47] value[49,57]
      attributes[2]: Attribute[59,81] name="transform" value="scale(001)" name[59,68] value[70,80]
    childNodes[1]: Element[83,87] name="g" selfClosing name[84,85] content[87,87] startTag[83,87]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="urn:foreign"><path fill="#ff0000" d="M000 000" transform="scale(001)"/><g/></svg>
```
