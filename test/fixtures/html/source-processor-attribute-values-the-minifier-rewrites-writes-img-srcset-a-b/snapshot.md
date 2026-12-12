## tokenizes: tokens

```
warning[13,14]:unexpected-character-in-unquoted-attribute-value warning[14,15]:unexpected-character-in-unquoted-attribute-value attr[5,11|12,22] open[0,23|1,4] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="img" selfClosing name[1,4] content[23,23] startTag[0,23]
        attributes: Attribute[5,22] name="srcset" value="a'\"b.png,," name[5,11] value[12,22]
```

## parses: errors

```
warning[13,14]:unexpected-character-in-unquoted-attribute-value warning[14,15]:unexpected-character-in-unquoted-attribute-value warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img srcset=a'"b.png,,>
```
