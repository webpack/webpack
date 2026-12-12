## tokenizes: tokens

```
warning[3,4]:unexpected-null-character attr[3,5|-1,-1] open[0,6|1,2] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="a" name[1,2] content[6,6] startTag[0,6]
        attributes: Attribute[3,5] name="�x" name[3,5]
```

## parses: errors

```
warning[3,4]:unexpected-null-character warning[0,6]:expected-doctype-but-got-start-tag warning[6,6]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<a \u0000x></a>"
```

## prints {"mode":"minify"}: code

```
<a �x></a>
```

## prints {"mode":"copy"}: code

```
"<a \u0000x>"
```
