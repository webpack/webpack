## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,25|-1,-1] attr[26,28|-1,-1] attr[29,32|-1,-1] attr[33,38|-1,-1] attr[39,41|-1,-1] open[0,42|1,6] open[42,52|43,51] attr[55,56|58,59|57,58|59,60]" open[52,61|53,54] warning[72,73]:unexpected-solidus-in-tag error[73,73]:eof-in-tag close[61,73|63,71] end=73
```

## parses: tree

```
Document[0,73]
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
      childNodes[1]: Element[42,73] name="noscript" name[43,51] content[52,73] startTag[42,52]
        childNodes: Element[52,73] name="p" name[53,54] content[61,73] startTag[52,61]
          attributes: Attribute[55,60] name="a" value="x" name[55,56] value[58,59]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,42]:expected-doctype-but-got-start-tag warning[72,73]:unexpected-solidus-in-tag error[73,73]:eof-in-tag warning[73,73]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<input type="text"{% if x %} a{% endif %}><noscript><p a="x"></noscript/

```
