## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,32|-1,-1] attr[33,35|-1,-1] attr[36,46|-1,-1] attr[47,52|-1,-1] attr[53,55|-1,-1] open[0,56|1,6] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,56] name="input" selfClosing name[1,6] content[56,56] startTag[0,56]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,20] name="{%" name[18,20]
        attributes[2]: Attribute[21,23] name="if" name[21,23]
        attributes[3]: Attribute[24,32] name="required" name[24,32]
        attributes[4]: Attribute[33,35] name="%}" name[33,35]
        attributes[5]: Attribute[36,46] name="required{%" name[36,46]
        attributes[6]: Attribute[47,52] name="endif" name[47,52]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,56]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text"{% if required %} required{% endif %}>
```

## prints {"mode":"minify"}: code

```
<input type=text {% if required %} required{% endif %}>
```

## prints {"mode":"minify","sortAttributes":true}: code

```
<input type=text {% if required %} required{% endif %}>
```
