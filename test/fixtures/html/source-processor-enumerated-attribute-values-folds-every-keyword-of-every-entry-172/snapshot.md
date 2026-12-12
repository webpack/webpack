## tokenizes: tokens

```
attr[6,12|14,20|13,14|20,21]" open[0,22|1,5] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="form" name[1,5] content[22,22] startTag[0,22]
        attributes: Attribute[6,21] name="method" value="DIALOG" name[6,12] value[14,20]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form method="DIALOG"></form>
```

## prints {"mode":"minify"}: code

```
<form method=dialog></form>
```

## prints {"mode":"copy"}: code

```
<form method="DIALOG">
```
