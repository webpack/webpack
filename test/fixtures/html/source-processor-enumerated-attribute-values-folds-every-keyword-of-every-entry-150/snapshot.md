## tokenizes: tokens

```
attr[8,16|18,21|17,18|21,22]" open[0,23|1,7] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="dialog" name[1,7] content[23,23] startTag[0,23]
        attributes: Attribute[8,22] name="closedby" value="any" name[8,16] value[18,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<dialog closedby="any"></dialog>
```

## prints {"mode":"minify"}: code

```
<dialog closedby=any></dialog>
```

## prints {"mode":"copy"}: code

```
<dialog closedby="any">
```
