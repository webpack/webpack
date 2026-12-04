## tokenizes: tokens

```
attr[6,7|8,9] open[0,10|1,5] open[10,20|11,19] open[20,25|21,24] open[25,31|26,30] close[31,38|33,37] close[38,44|40,43] close[44,55|46,54] close[55,62|57,61] end=62
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,62] name="html" name[1,5] content[10,55] startTag[0,10] endTag[55,62]
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[10,55] name="template" name[11,19] content[20,44] startTag[10,20] endTag[44,55]
        content: DocumentFragment[0,0]
          childNodes: Element[20,44] name="div" name[21,24] content[25,38] startTag[20,25] endTag[38,44]
            childNodes: Element[25,38] name="span" name[26,30] content[31,31] startTag[25,31] endTag[31,38]
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[6,9] name="a" value="b" name[6,7] value[8,9]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<html a=b><template><div><span></span></div></template></html>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,62] name="html" name[1,5] content[10,55] startTag[0,10] endTag[55,62]
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[10,55] name="template" name[11,19] content[20,44] startTag[10,20] endTag[44,55]
        content: DocumentFragment[0,0]
          childNodes: Element[20,44] name="div" name[21,24] content[25,38] startTag[20,25] endTag[38,44]
            childNodes: Element[25,38] name="span" name[26,30] content[31,31] startTag[25,31] endTag[31,38]
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[6,9] name="a" value="b" name[6,7] value[8,9]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```
