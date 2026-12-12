## tokenizes: tokens

```
attr[8,16|18,28|17,18|28,29]" open[0,30|1,7] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="dialog" name[1,7] content[30,30] startTag[0,30]
        attributes: Attribute[8,29] name="closedby" value="ZzCustomZz" name[8,16] value[18,28]
```

## parses: errors

```
warning[0,30]:expected-doctype-but-got-start-tag warning[30,30]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<dialog closedby="ZzCustomZz"></dialog>
```

## prints {"mode":"minify"}: code

```
<dialog closedby=ZzCustomZz></dialog>
```

## prints {"mode":"copy"}: code

```
<dialog closedby="ZzCustomZz">
```
