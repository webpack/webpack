## tokenizes: tokens

```
attr[6,7|8,9] open[0,10|1,5] open[10,20|11,19] open[20,25|21,24] close[25,31|27,30] open[31,36|32,35] close[36,42|38,41] close[42,53|44,52] close[53,60|55,59] end=60
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,60] name="body" name[1,5] content[10,53] startTag[0,10] endTag[53,60]
      attributes: Attribute[6,9] name="a" value="b" name[6,7] value[8,9]
      childNodes: Element[10,53] name="template" name[11,19] content[20,42] startTag[10,20] endTag[42,53]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[20,31] name="div" name[21,24] content[25,25] startTag[20,25] endTag[25,31]
          childNodes[1]: Element[31,42] name="div" name[32,35] content[36,36] startTag[31,36] endTag[36,42]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body a=b><template><div></div><div></div></template></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,60] name="body" name[1,5] content[10,53] startTag[0,10] endTag[53,60]
      attributes: Attribute[6,9] name="a" value="b" name[6,7] value[8,9]
      childNodes: Element[10,53] name="template" name[11,19] content[20,42] startTag[10,20] endTag[42,53]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[20,31] name="div" name[21,24] content[25,25] startTag[20,25] endTag[25,31]
          childNodes[1]: Element[31,42] name="div" name[32,35] content[36,36] startTag[31,36] endTag[36,42]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```
