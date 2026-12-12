## tokenizes: tokens

```
attr[7,11|13,21|12,13|21,22]" warning[22,23]:missing-whitespace-between-attributes attr[22,24|-1,-1] attr[25,27|-1,-1] attr[28,30|-1,-1] attr[31,33|-1,-1] attr[34,41|43,50|42,43|50,51]" warning[51,52]:missing-whitespace-between-attributes attr[51,53|-1,-1] attr[54,59|-1,-1] attr[60,62|-1,-1] open[0,63|1,6] end=63
```

## parses: tree

```
Document[0,63]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,63] name="input" selfClosing name[1,6] content[63,63] startTag[0,63]
        attributes[0]: Attribute[7,22] name="type" value="checkbox" name[7,11] value[13,21]
        attributes[1]: Attribute[22,24] name="{%" name[22,24]
        attributes[2]: Attribute[25,27] name="if" name[25,27]
        attributes[3]: Attribute[28,30] name="on" name[28,30]
        attributes[4]: Attribute[31,33] name="%}" name[31,33]
        attributes[5]: Attribute[34,51] name="checked" value="checked" name[34,41] value[43,50]
        attributes[6]: Attribute[54,59] name="endif" name[54,59]
```

## parses: errors

```
warning[22,23]:missing-whitespace-between-attributes warning[51,52]:missing-whitespace-between-attributes warning[0,63]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="checkbox"{% if on %} checked="checked"{% endif %}>
```

## prints {"mode":"minify"}: code

```
<input type=checkbox {% if on %} checked {% endif %}>
```
