## tokenizes: tokens

```
attr[8,12|14,19|13,14|19,20]" open[0,21|1,7] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="button" name[1,7] content[21,21] startTag[0,21]
        attributes: Attribute[8,20] name="type" value="reset" name[8,12] value[14,19]
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button type="reset"></button>
```

## prints {"mode":"minify"}: code

```
<button type=reset></button>
```

## prints {"mode":"copy"}: code

```
<button type="reset">
```
