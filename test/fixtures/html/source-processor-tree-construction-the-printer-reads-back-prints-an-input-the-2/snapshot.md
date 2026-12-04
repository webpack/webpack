## tokenizes: tokens

```
attr[7,11|12,13] attr[14,18|19,23] open[0,24|1,6] open[24,31|25,30] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="input" selfClosing name[1,6] content[24,24] startTag[0,24]
        attributes[0]: Attribute[7,13] name="name" value="x" name[7,11] value[12,13]
        attributes[1]: Attribute[14,23] name="type" value="text" name[14,18] value[19,23]
      childNodes[1]: Element[24,39] name="table" name[25,30] content[31,31] startTag[24,31] endTag[31,39]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<input name=x type=text><table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="input" selfClosing name[1,6] content[24,24] startTag[0,24]
        attributes[0]: Attribute[7,13] name="name" value="x" name[7,11] value[12,13]
        attributes[1]: Attribute[14,23] name="type" value="text" name[14,18] value[19,23]
      childNodes[1]: Element[24,39] name="table" name[25,30] content[31,31] startTag[24,31] endTag[31,39]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```
