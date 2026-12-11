## tokenizes: tokens

```
attr[5,12|14,18|13,14|18,19]" open[0,20|1,4] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="div" name[1,4] content[20,20] startTag[0,20]
        attributes: Attribute[5,19] name="popover" value="hint" name[5,12] value[14,18]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div popover="hint"></div>
```

## prints {"mode":"minify"}: code

```
<div popover=hint></div>
```

## prints {"mode":"copy"}: code

```
<div popover="hint">
```
