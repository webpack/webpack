## tokenizes: tokens

```
attr[5,20|22,26|21,22|26,27]" open[0,28|1,4] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="div" name[1,4] content[28,28] startTag[0,28]
        attributes: Attribute[5,27] name="contenteditable" value="TRUE" name[5,20] value[22,26]
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div contenteditable="TRUE"></div>
```

## prints {"mode":"minify"}: code

```
<div contenteditable=true></div>
```

## prints {"mode":"copy"}: code

```
<div contenteditable="TRUE">
```
