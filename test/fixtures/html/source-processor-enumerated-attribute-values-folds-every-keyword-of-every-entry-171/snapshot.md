## tokenizes: tokens

```
attr[6,12|14,18|13,14|18,19]" open[0,20|1,5] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="form" name[1,5] content[20,20] startTag[0,20]
        attributes: Attribute[6,19] name="method" value="post" name[6,12] value[14,18]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form method="post"></form>
```

## prints {"mode":"minify"}: code

```
<form method=post></form>
```

## prints {"mode":"copy"}: code

```
<form method="post">
```
