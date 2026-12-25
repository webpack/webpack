## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,25|-1,-1] attr[26,28|-1,-1] attr[29,32|-1,-1] attr[33,38|-1,-1] attr[39,41|-1,-1] open[0,42|1,6] open[42,49|43,48] open[49,60|50,59] text[60,62] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,42] name="input" selfClosing name[1,6] content[42,42] startTag[0,42]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,20] name="{%" name[18,20]
        attributes[2]: Attribute[21,23] name="if" name[21,23]
        attributes[3]: Attribute[24,25] name="x" name[24,25]
        attributes[4]: Attribute[26,28] name="%}" name[26,28]
        attributes[5]: Attribute[29,32] name="a{%" name[29,32]
        attributes[6]: Attribute[33,38] name="endif" name[33,38]
      childNodes[1]: Element[49,62] name="plaintext" name[50,59] content[60,62] startTag[49,60]
        childNodes: Text[60,62] value="x\n"
      childNodes[2]: Element[42,62] name="table" name[43,48] content[49,62] startTag[42,49]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,42]:expected-doctype-but-got-start-tag warning[49,60]:unexpected-start-tag-implies-table-voodoo warning[60,61]:unexpected-character-implies-table-voodoo warning[61,62]:unexpected-character-implies-table-voodoo warning[62,62]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<input type="text"{% if x %} a{% endif %}><table><plaintext>x

```
