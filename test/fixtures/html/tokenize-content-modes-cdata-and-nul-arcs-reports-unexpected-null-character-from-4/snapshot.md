## tokenizes: tokens

```
warning[5,6]:unexpected-null-character attr[3,4|5,6] open[0,7|1,2] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,7] name="a" name[1,2] content[7,7] startTag[0,7]
        attributes: Attribute[3,6] name="b" value="\u0000" name[3,4] value[5,6]
```

## parses: errors

```
warning[5,6]:unexpected-null-character warning[0,7]:expected-doctype-but-got-start-tag warning[7,7]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<a b=\u0000></a>"
```

## prints {"mode":"copy"}: code

```
"<a b=\u0000>"
```
