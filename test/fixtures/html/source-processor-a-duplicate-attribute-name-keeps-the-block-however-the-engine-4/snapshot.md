## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,25|-1,-1] attr[26,28|-1,-1] attr[29,39|-1,-1] attr[40,45|-1,-1] attr[46,50|-1,-1] attr[51,53|-1,-1] attr[54,55|-1,-1] attr[56,58|-1,-1] attr[59,69|-1,-1] attr[70,75|-1,-1] attr[76,78|-1,-1] open[0,79|1,6] end=79
```

## parses: tree

```
Document[0,79]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,79] name="input" selfClosing name[1,6] content[79,79] startTag[0,79]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,20] name="{%" name[18,20]
        attributes[2]: Attribute[21,23] name="if" name[21,23]
        attributes[3]: Attribute[24,25] name="a" name[24,25]
        attributes[4]: Attribute[26,28] name="%}" name[26,28]
        attributes[5]: Attribute[29,39] name="required{%" name[29,39]
        attributes[6]: Attribute[40,45] name="endif" name[40,45]
        attributes[7]: Attribute[46,50] name="%}{%" name[46,50]
        attributes[8]: Attribute[54,55] name="b" name[54,55]
        attributes[9]: Attribute[59,69] name="disabled{%" name[59,69]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,79]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text"{% if a %} required{% endif %}{% if b %} disabled{% endif %}>
```

## prints {"mode":"minify"}: code

```
<input type=text {% if a %} required{% endif %}{% if b %} disabled{% endif %}>
```
