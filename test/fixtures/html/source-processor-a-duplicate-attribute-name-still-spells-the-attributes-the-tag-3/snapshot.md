## tokenizes: tokens

```
attr[7,11|13,22|12,13|22,23]" warning[23,24]:missing-whitespace-between-attributes attr[23,25|-1,-1] attr[26,28|-1,-1] attr[29,30|-1,-1] attr[31,33|-1,-1] attr[34,37|-1,-1] attr[38,43|-1,-1] attr[44,46|-1,-1] open[0,47|1,6] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="input" selfClosing name[1,6] content[47,47] startTag[0,47]
        attributes[0]: Attribute[7,23] name="type" value="text" name[7,11] value[13,22]
        attributes[1]: Attribute[23,25] name="{%" name[23,25]
        attributes[2]: Attribute[26,28] name="if" name[26,28]
        attributes[3]: Attribute[29,30] name="x" name[29,30]
        attributes[4]: Attribute[31,33] name="%}" name[31,33]
        attributes[5]: Attribute[34,37] name="a{%" name[34,37]
        attributes[6]: Attribute[38,43] name="endif" name[38,43]
```

## parses: errors

```
warning[23,24]:missing-whitespace-between-attributes warning[0,47]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="&#x74;ext"{% if x %} a{% endif %}>
```

## prints {"mode":"minify"}: code

```
<input type=text {% if x %} a{% endif %}>
```
