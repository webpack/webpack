## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,27|-1,-1] attr[28,30|-1,-1] attr[31,41|-1,-1] attr[42,47|-1,-1] attr[48,50|-1,-1] open[0,51|1,6] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="input" selfClosing name[1,6] content[51,51] startTag[0,51]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,20] name="{%" name[18,20]
        attributes[2]: Attribute[21,23] name="if" name[21,23]
        attributes[3]: Attribute[24,27] name="foo" name[24,27]
        attributes[4]: Attribute[28,30] name="%}" name[28,30]
        attributes[5]: Attribute[31,41] name="required{%" name[31,41]
        attributes[6]: Attribute[42,47] name="endif" name[42,47]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,51]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text"{% if Foo %} required{% endif %}>
```

## prints {"mode":"minify"}: code

```
<input type=text {% if Foo %} required{% endif %}>
```
