## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,34|-1,-1] attr[35,37|-1,-1] attr[38,48|-1,-1] attr[49,54|-1,-1] attr[55,57|-1,-1] open[0,58|1,6] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,58] name="input" selfClosing name[1,6] content[58,58] startTag[0,58]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,20] name="{%" name[18,20]
        attributes[2]: Attribute[21,23] name="if" name[21,23]
        attributes[3]: Attribute[24,34] name="isrequired" name[24,34]
        attributes[4]: Attribute[35,37] name="%}" name[35,37]
        attributes[5]: Attribute[38,48] name="required{%" name[38,48]
        attributes[6]: Attribute[49,54] name="endif" name[49,54]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,58]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text"{% if isRequired %} required{% endif %}>
```

## prints {"mode":"minify"}: code

```
<input type=text {% if isRequired %} required{% endif %}>
```
