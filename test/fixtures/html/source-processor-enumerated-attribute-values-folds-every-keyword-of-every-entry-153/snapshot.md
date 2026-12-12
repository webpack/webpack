## tokenizes: tokens

```
attr[8,16|18,22|17,18|22,23]" open[0,24|1,7] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="dialog" name[1,7] content[24,24] startTag[0,24]
        attributes: Attribute[8,23] name="closedby" value="NONE" name[8,16] value[18,22]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<dialog closedby="NONE"></dialog>
```

## prints {"mode":"minify"}: code

```
<dialog closedby=none></dialog>
```

## prints {"mode":"copy"}: code

```
<dialog closedby="NONE">
```
