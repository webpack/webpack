## tokenizes: tokens

```
attr[5,20|22,32|21,22|32,33]" open[0,34|1,4] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="div" name[1,4] content[34,34] startTag[0,34]
        attributes: Attribute[5,33] name="contenteditable" value="ZzCustomZz" name[5,20] value[22,32]
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag warning[34,34]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div contenteditable="ZzCustomZz"></div>
```

## prints {"mode":"minify"}: code

```
<div contenteditable=ZzCustomZz></div>
```

## prints {"mode":"copy"}: code

```
<div contenteditable="ZzCustomZz">
```
