## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]' warning[18,19]:missing-whitespace-between-attributes attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,25|-1,-1] attr[26,28|-1,-1] attr[29,32|-1,-1] attr[33,38|-1,-1] attr[39,41|43,43|42,43|43,44]' open[0,45|1,6] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,45] name="input" selfClosing name[1,6] content[45,45] startTag[0,45]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,20] name="{%" name[18,20]
        attributes[2]: Attribute[21,23] name="if" name[21,23]
        attributes[3]: Attribute[24,25] name="x" name[24,25]
        attributes[4]: Attribute[26,28] name="%}" name[26,28]
        attributes[5]: Attribute[29,32] name="a{%" name[29,32]
        attributes[6]: Attribute[33,38] name="endif" name[33,38]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,45]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type='text'{% if x %} a{% endif %}=''>
```

## prints {"mode":"minify"}: code

```
<input type=text {% if x %} a{% endif %}=''>
```
