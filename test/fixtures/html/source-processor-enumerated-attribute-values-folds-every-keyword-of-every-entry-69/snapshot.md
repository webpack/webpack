## tokenizes: tokens

```
attr[5,14|16,26|15,16|26,27]" open[0,28|1,4] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="div" name[1,4] content[28,28] startTag[0,28]
        attributes: Attribute[5,27] name="inputmode" value="ZzCustomZz" name[5,14] value[16,26]
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div inputmode="ZzCustomZz"></div>
```

## prints {"mode":"minify"}: code

```
<div inputmode=ZzCustomZz></div>
```

## prints {"mode":"copy"}: code

```
<div inputmode="ZzCustomZz">
```
