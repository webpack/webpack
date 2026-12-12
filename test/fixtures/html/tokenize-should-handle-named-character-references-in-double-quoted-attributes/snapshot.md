## tokenizes: tokens

```
attr[3,7|9,21|8,9|21,22]" open[0,23|1,2] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="a" name[1,2] content[23,23] startTag[0,23]
        attributes: Attribute[3,22] name="href" value="?a=1&b=2" name[3,7] value[9,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="?a=1&amp;b=2"></a>
```

## prints {"mode":"minify"}: code

```
<a href="?a=1&b=2"></a>
```

## prints {"mode":"copy"}: code

```
<a href="?a=1&amp;b=2">
```
