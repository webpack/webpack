## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,42|-1,-1] attr[43,45|-1,-1] attr[46,56|-1,-1] attr[57,62|-1,-1] attr[63,65|-1,-1] open[0,66|1,6] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,66] name="input" selfClosing name[1,6] content[66,66] startTag[0,66]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,20] name="{%" name[18,20]
        attributes[2]: Attribute[21,23] name="if" name[21,23]
        attributes[3]: Attribute[24,42] name="options.isrequired" name[24,42]
        attributes[4]: Attribute[43,45] name="%}" name[43,45]
        attributes[5]: Attribute[46,56] name="required{%" name[46,56]
        attributes[6]: Attribute[57,62] name="endif" name[57,62]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,66]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text"{% if options.isRequired %} required{% endif %}>
```

## prints {"mode":"minify"}: code

```
<input type=text {% if options.isRequired %} required{% endif %}>
```
