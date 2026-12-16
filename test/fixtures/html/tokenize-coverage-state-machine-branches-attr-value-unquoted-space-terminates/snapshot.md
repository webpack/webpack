## tokenizes: tokens

```
attr[3,6|7,10] attr[11,14|-1,-1] open[0,15|1,2] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="a" name[1,2] content[15,15] startTag[0,15]
        attributes[0]: Attribute[3,10] name="foo" value="bar" name[3,6] value[7,10]
        attributes[1]: Attribute[11,14] name="baz" name[11,14]
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag warning[15,15]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a foo="bar" baz></a>
```

## prints {"mode":"copy"}: code

```
<a foo=bar baz>
```

## prints {"mode":"minify"}: code

```
<a foo=bar baz></a>
```
