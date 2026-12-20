## tokenizes: tokens

```
attr[8,12|14,20|13,14|20,21]" open[0,22|1,7] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="button" name[1,7] content[22,22] startTag[0,22]
        attributes: Attribute[8,21] name="type" value="button" name[8,12] value[14,20]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button type="button"></button>
```

## prints {"mode":"minify"}: code

```
<button type=button></button>
```

## prints {"mode":"copy"}: code

```
<button type="button">
```
