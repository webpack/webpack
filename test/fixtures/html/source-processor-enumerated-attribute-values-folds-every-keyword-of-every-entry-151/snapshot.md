## tokenizes: tokens

```
attr[8,16|18,30|17,18|30,31]" open[0,32|1,7] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="dialog" name[1,7] content[32,32] startTag[0,32]
        attributes: Attribute[8,31] name="closedby" value="CLOSEREQUEST" name[8,16] value[18,30]
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<dialog closedby="CLOSEREQUEST"></dialog>
```

## prints {"mode":"minify"}: code

```
<dialog closedby=closerequest></dialog>
```

## prints {"mode":"copy"}: code

```
<dialog closedby="CLOSEREQUEST">
```
