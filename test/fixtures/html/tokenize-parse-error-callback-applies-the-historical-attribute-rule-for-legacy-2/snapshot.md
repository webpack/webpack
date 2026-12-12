## tokenizes: tokens

```
attr[3,7|9,16|8,9|16,17]" open[0,18|1,2] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="a" name[1,2] content[18,18] startTag[0,18]
        attributes: Attribute[3,17] name="href" value="?x&ampY" name[3,7] value[9,16]
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag warning[18,18]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="?x&ampY"></a>
```

## prints {"mode":"minify"}: code

```
<a href=?x&ampY></a>
```

## prints {"mode":"copy"}: code

```
<a href="?x&ampY">
```
