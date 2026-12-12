## tokenizes: tokens

```
attr[5,11|13,19|12,13|19,20]" open[0,21|1,4] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[21,21] startTag[0,21]
        attributes: Attribute[5,20] name="hidden" value="HIDDEN" name[5,11] value[13,19]
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div hidden="HIDDEN"></div>
```

## prints {"mode":"minify"}: code

```
<div hidden=hidden></div>
```

## prints {"mode":"copy"}: code

```
<div hidden="HIDDEN">
```
