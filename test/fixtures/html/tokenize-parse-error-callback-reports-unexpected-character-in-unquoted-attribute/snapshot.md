## tokenizes: tokens

```
warning[8,9]:unexpected-character-in-unquoted-attribute-value attr[3,6|7,10] open[0,11|1,2] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="a" name[1,2] content[11,11] startTag[0,11]
        attributes: Attribute[3,10] name="foo" value="x\"y" name[3,6] value[7,10]
```

## parses: errors

```
warning[8,9]:unexpected-character-in-unquoted-attribute-value warning[0,11]:expected-doctype-but-got-start-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a foo=x"y></a>
```

## prints {"mode":"copy"}: code

```
<a foo=x"y>
```
