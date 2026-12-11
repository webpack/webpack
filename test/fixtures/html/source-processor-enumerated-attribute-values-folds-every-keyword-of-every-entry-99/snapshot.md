## tokenizes: tokens

```
attr[5,14|16,19|15,16|19,20]" open[0,21|1,4] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[21,21] startTag[0,21]
        attributes: Attribute[5,20] name="translate" value="YES" name[5,14] value[16,19]
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div translate="YES"></div>
```

## prints {"mode":"minify"}: code

```
<div translate=yes></div>
```

## prints {"mode":"copy"}: code

```
<div translate="YES">
```
