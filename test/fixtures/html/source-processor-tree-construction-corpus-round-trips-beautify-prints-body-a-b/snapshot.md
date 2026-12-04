## tokenizes: tokens

```
attr[6,7|8,9] open[0,10|1,5] open[10,20|11,19] open[20,25|21,24] close[25,31|27,30] attr[37,38|39,40] open[31,41|32,36] open[41,46|42,45] close[46,52|48,51] close[52,59|54,58] close[59,70|61,69] close[70,77|72,76] end=77
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,77] name="body" name[1,5] content[10,70] startTag[0,10] endTag[70,77]
      attributes: Attribute[6,9] name="a" value="b" name[6,7] value[8,9]
      childNodes: Element[10,70] name="template" name[11,19] content[20,59] startTag[10,20] endTag[59,70]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[20,31] name="div" name[21,24] content[25,25] startTag[20,25] endTag[25,31]
          childNodes[1]: Element[41,52] name="div" name[42,45] content[46,46] startTag[41,46] endTag[46,52]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[31,41]:unexpected-start-tag warning[52,59]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<body a=b><template><div></div><div></div></template></body>
```

## prints {"mode":"beautify"}: code

```
<body a=b><template><div></div><div></div></template></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,77] name="body" name[1,5] content[10,70] startTag[0,10] endTag[70,77]
      attributes: Attribute[6,9] name="a" value="b" name[6,7] value[8,9]
      childNodes: Element[10,70] name="template" name[11,19] content[20,59] startTag[10,20] endTag[59,70]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[20,31] name="div" name[21,24] content[25,25] startTag[20,25] endTag[25,31]
          childNodes[1]: Element[41,52] name="div" name[42,45] content[46,46] startTag[41,46] endTag[46,52]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[31,41]:unexpected-start-tag warning[52,59]:unexpected-end-tag
```
