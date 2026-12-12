## tokenizes: tokens

```
attr[5,14|16,18|15,16|18,19]" open[0,20|1,4] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="div" name[1,4] content[20,20] startTag[0,20]
        attributes: Attribute[5,19] name="translate" value="NO" name[5,14] value[16,18]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div translate="NO"></div>
```

## prints {"mode":"minify"}: code

```
<div translate=no></div>
```

## prints {"mode":"copy"}: code

```
<div translate="NO">
```
