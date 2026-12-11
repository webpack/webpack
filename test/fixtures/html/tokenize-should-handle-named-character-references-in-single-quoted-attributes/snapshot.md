## tokenizes: tokens

```
attr[3,7|9,18|8,9|18,19]' open[0,20|1,2] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="a" name[1,2] content[20,20] startTag[0,20]
        attributes: Attribute[3,19] name="href" value="?x=1<2" name[3,7] value[9,18]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href='?x=1&lt;2'></a>
```

## prints {"mode":"minify"}: code

```
<a href="?x=1<2"></a>
```

## prints {"mode":"copy"}: code

```
<a href='?x=1&lt;2'>
```
